import assert from "node:assert/strict";
import test from "node:test";
import handleRsvp from "../api/rsvp.mjs";

const endpoint = "https://script.google.com/macros/s/test/exec";
const validPayload = {
  name: "Guest",
  attending: "YES",
  email: "guest@example.com",
  phone: "",
  message: "",
};

const makeRequest = (body, method = "POST") => ({ method, body });

const makeResponse = () => ({
  headers: {},
  statusCode: null,
  body: null,
  setHeader(name, value) {
    this.headers[name] = value;
  },
  status(statusCode) {
    this.statusCode = statusCode;
    return this;
  },
  json(body) {
    this.body = body;
    return this;
  },
});

test("rejects invalid RSVP data without contacting Apps Script", async () => {
  const previousUrl = process.env.APPS_SCRIPT_URL;
  const previousFetch = globalThis.fetch;
  let fetchCalled = false;
  process.env.APPS_SCRIPT_URL = endpoint;
  globalThis.fetch = async () => {
    fetchCalled = true;
    throw new Error("Apps Script should not be called for invalid data.");
  };

  try {
    const response = makeResponse();
    await handleRsvp(makeRequest({ ...validPayload, email: "not-an-email" }), response);
    assert.equal(response.statusCode, 400);
    assert.equal(fetchCalled, false);
  } finally {
    globalThis.fetch = previousFetch;
    if (previousUrl === undefined) delete process.env.APPS_SCRIPT_URL;
    else process.env.APPS_SCRIPT_URL = previousUrl;
  }
});

test("forwards optional phone as an empty string and requires Apps Script confirmation", async () => {
  const previousUrl = process.env.APPS_SCRIPT_URL;
  const previousFetch = globalThis.fetch;
  let captured;
  process.env.APPS_SCRIPT_URL = endpoint;
  globalThis.fetch = async (url, options) => {
    captured = { url, options };
    return new Response(JSON.stringify({ success: true }), { status: 200 });
  };

  try {
    const response = makeResponse();
    await handleRsvp(makeRequest(validPayload), response);
    assert.equal(response.statusCode, 200);
    assert.deepEqual(response.body, { success: true });
    assert.equal(captured.url, endpoint);
    assert.equal(captured.options.method, "POST");
    assert.deepEqual(JSON.parse(captured.options.body), validPayload);
  } finally {
    globalThis.fetch = previousFetch;
    if (previousUrl === undefined) delete process.env.APPS_SCRIPT_URL;
    else process.env.APPS_SCRIPT_URL = previousUrl;
  }
});

test("does not report success when Apps Script does not confirm the RSVP", async () => {
  const previousUrl = process.env.APPS_SCRIPT_URL;
  const previousFetch = globalThis.fetch;
  process.env.APPS_SCRIPT_URL = endpoint;
  globalThis.fetch = async () =>
    new Response(JSON.stringify({ success: false }), { status: 200 });

  try {
    const response = makeResponse();
    await handleRsvp(makeRequest(validPayload), response);
    assert.equal(response.statusCode, 502);
    assert.equal(response.body.success, false);
  } finally {
    globalThis.fetch = previousFetch;
    if (previousUrl === undefined) delete process.env.APPS_SCRIPT_URL;
    else process.env.APPS_SCRIPT_URL = previousUrl;
  }
});
