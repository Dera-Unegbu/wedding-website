import handleRsvp from "../../api/rsvp.mjs";

export default async function rsvp(request) {
  const headers = new Headers();
  let statusCode = 200;
  let responseBody;

  await handleRsvp(
    {
      method: request.method,
      body: await request.text(),
    },
    {
      setHeader(name, value) {
        headers.set(name, value);
      },
      status(status) {
        statusCode = status;
        return this;
      },
      json(body) {
        responseBody = body;
        return this;
      },
    },
  );

  headers.set("Content-Type", "application/json; charset=utf-8");
  return new Response(JSON.stringify(responseBody), {
    status: statusCode,
    headers,
  });
}
