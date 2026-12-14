const respond = (response, status, body) => {
  response.setHeader("Cache-Control", "no-store");
  return response.status(status).json(body);
};

const isString = (value) => typeof value === "string";

const parseRequestBody = (body) => {
  if (isString(body)) {
    return JSON.parse(body);
  }
  return body;
};

export default async function handleRsvp(request, response) {
  if (request.method !== "POST") {
    response.setHeader("Allow", "POST");
    return respond(response, 405, { success: false, error: "Method not allowed." });
  }

  const scriptUrl = process.env.APPS_SCRIPT_URL;
  if (!scriptUrl) {
    return respond(response, 503, {
      success: false,
      error: "RSVP service is not configured.",
    });
  }

  let submitted;
  try {
    submitted = parseRequestBody(request.body);
  } catch {
    return respond(response, 400, { success: false, error: "Invalid RSVP request." });
  }

  if (!submitted || typeof submitted !== "object" || Array.isArray(submitted)) {
    return respond(response, 400, { success: false, error: "Invalid RSVP request." });
  }

  if (
    (submitted.website !== undefined && !isString(submitted.website)) ||
    (isString(submitted.website) && submitted.website.trim()) ||
    (submitted.phone !== undefined && !isString(submitted.phone)) ||
    (submitted.message !== undefined && !isString(submitted.message))
  ) {
    return respond(response, 400, { success: false, error: "Invalid RSVP request." });
  }

  const payload = {
    name: isString(submitted.name) ? submitted.name.trim() : "",
    attending: submitted.attending,
    email: isString(submitted.email) ? submitted.email.trim() : "",
    phone: isString(submitted.phone) ? submitted.phone.trim() : "",
    message: isString(submitted.message) ? submitted.message.trim() : "",
  };

  if (
    !payload.name ||
    payload.name.length > 120 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(payload.email) ||
    payload.email.length > 254 ||
    !["YES", "MAYBE", "NO"].includes(payload.attending) ||
    payload.phone.length > 40 ||
    payload.message.length > 1000
  ) {
    return respond(response, 400, {
      success: false,
      error: "Check the RSVP details and try again.",
    });
  }

  let parsedScriptUrl;
  try {
    parsedScriptUrl = new URL(scriptUrl);
  } catch {
    return respond(response, 503, {
      success: false,
      error: "RSVP service is not configured correctly.",
    });
  }

  if (
    parsedScriptUrl.protocol !== "https:" ||
    parsedScriptUrl.hostname !== "script.google.com"
  ) {
    return respond(response, 503, {
      success: false,
      error: "RSVP service is not configured correctly.",
    });
  }

  try {
    const upstream = await fetch(scriptUrl, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify(payload),
      redirect: "follow",
      signal: AbortSignal.timeout(8000),
    });

    const text = await upstream.text();
    if (!upstream.ok) {
      throw new Error(`Apps Script returned HTTP ${upstream.status}.`);
    }

    let result;
    try {
      result = JSON.parse(text);
    } catch {
      throw new Error("Apps Script did not return JSON confirmation.");
    }

    if (!result || result.success !== true) {
      throw new Error("Apps Script did not confirm the RSVP.");
    }
  } catch (error) {
    console.error("RSVP forwarding failed:", error.message);
    return respond(response, 502, {
      success: false,
      error: "We could not record your RSVP. Please try WhatsApp or contact the couple.",
    });
  }

  return respond(response, 200, { success: true });
}
