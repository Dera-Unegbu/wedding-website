import assert from "node:assert/strict";
import test from "node:test";
import handleNetlifyRsvp from "../netlify/functions/rsvp.mjs";

const endpoint = "https://script.google.com/macros/s/test/exec";
const validPayload = {
  name: "Guest",
  attending: "YES",
  email: "guest@example.com",
  phone: "",
  message: "",
};

test("adapts Netlify requests and returns the confirmed RSVP response", async () => {
  const previousUrl = process.env.APPS_SCRIPT_URL;
  const previousFetch = globalThis.fetch;
  let forwarded;
  process.env.APPS_SCRIPT_URL = endpoint;
  globalThis.fetch = async (url, options) => {
    forwarded = { url, options };
    return new Response(JSON.stringify({ success: true }), { status: 200 });
  };

  try {
    const response = await handleNetlifyRsvp(
      new Request("https://example.test/api/rsvp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(validPayload),
      }),
    );

    assert.equal(response.status, 200);
    assert.match(response.headers.get("content-type"), /application\/json/);
    assert.deepEqual(await response.json(), { success: true });
    assert.equal(forwarded.url, endpoint);
    assert.deepEqual(JSON.parse(forwarded.options.body), validPayload);
  } finally {
    globalThis.fetch = previousFetch;
    if (previousUrl === undefined) delete process.env.APPS_SCRIPT_URL;
    else process.env.APPS_SCRIPT_URL = previousUrl;
  }
});

test("preserves the RSVP endpoint's method-not-allowed response", async () => {
  const response = await handleNetlifyRsvp(
    new Request("https://example.test/api/rsvp", { method: "GET" }),
  );

  assert.equal(response.status, 405);
  assert.equal(response.headers.get("allow"), "POST");
  assert.deepEqual(await response.json(), {
    success: false,
    error: "Method not allowed.",
  });
});
