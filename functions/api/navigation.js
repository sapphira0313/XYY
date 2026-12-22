const MAX_PAYLOAD_BYTES = 256 * 1024;
const MAX_ITEMS_PER_LIST = 500;

const jsonResponse = (body, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: {
      "Cache-Control": "no-store",
      "Content-Type": "application/json; charset=utf-8",
    },
  });

const isAuthorized = (request, token) => {
  const authorization = request.headers.get("Authorization") || "";
  const supplied = authorization.startsWith("Bearer ") ? authorization.slice(7) : "";
  const encoder = new TextEncoder();
  const expectedBytes = encoder.encode(token);
  const suppliedBytes = encoder.encode(supplied);
  let difference = expectedBytes.length ^ suppliedBytes.length;
  for (let index = 0; index < Math.max(expectedBytes.length, suppliedBytes.length); index += 1) {
    difference |= (expectedBytes[index] || 0) ^ (suppliedBytes[index] || 0);
  }
  return difference === 0;
};

const isRecord = (value) =>
  value !== null && typeof value === "object" && !Array.isArray(value);

const isStringRecord = (value) =>
  isRecord(value) &&
  Object.entries(value).every(([key, item]) =>
    key.length <= 2048 && typeof item === "string" && item.length <= 4096
  );

const isBoundedArray = (value, predicate) =>
  Array.isArray(value) && value.length <= MAX_ITEMS_PER_LIST && value.every(predicate);

const isNavigationEdits = (value) =>
  isRecord(value) &&
  isStringRecord(value.sections) &&
  isRecord(value.sites) &&
  Object.keys(value.sites).length <= MAX_ITEMS_PER_LIST &&
  Object.values(value.sites).every((site) =>
    isRecord(site) &&
    ["name", "description", "url", "icon"].every((key) =>
      typeof site[key] === "string" && site[key].length <= 4096
    )
  ) &&
  isBoundedArray(value.customSections, (section) =>
    isRecord(section) &&
    typeof section.id === "string" &&
    typeof section.name === "string" &&
    section.id.length <= 256 &&
    section.name.length <= 256
  ) &&
  isBoundedArray(value.deletedSections, (id) =>
    typeof id === "string" && id.length <= 256
  ) &&
  isBoundedArray(value.customSites, (site) =>
    isRecord(site) &&
    ["id", "sectionId", "name", "description", "url", "icon"].every((key) =>
      typeof site[key] === "string" && site[key].length <= 4096
    )
  ) &&
  isBoundedArray(value.deletedSites, (id) =>
    typeof id === "string" && id.length <= 4096
  );

export async function onRequestGet({ request, env }) {
  if (!env.NAVIGATION_DB) {
    return jsonResponse({ error: "Cloudflare D1 binding NAVIGATION_DB is not configured." }, 503);
  }
  if (!env.NAVIGATION_WRITE_TOKEN || env.NAVIGATION_WRITE_TOKEN.length < 8) {
    return jsonResponse({ error: "Cloudflare navigation password is not configured." }, 503);
  }
  if (!isAuthorized(request, env.NAVIGATION_WRITE_TOKEN)) {
    return jsonResponse({ error: "A valid navigation password is required." }, 401);
  }

  const saved = await env.NAVIGATION_DB
    .prepare("SELECT data, updated_at FROM navigation_state WHERE id = 1")
    .first();
  return jsonResponse({
    edits: saved ? JSON.parse(saved.data) : null,
    updatedAt: saved?.updated_at || null,
  });
}

export async function onRequestPut({ request, env }) {
  if (!env.NAVIGATION_DB) {
    return jsonResponse({ error: "Cloudflare D1 binding NAVIGATION_DB is not configured." }, 503);
  }
  if (!env.NAVIGATION_WRITE_TOKEN || env.NAVIGATION_WRITE_TOKEN.length < 8) {
    return jsonResponse({ error: "Cloudflare navigation password is not configured." }, 503);
  }
  if (!isAuthorized(request, env.NAVIGATION_WRITE_TOKEN)) {
    return jsonResponse({ error: "A valid navigation password is required." }, 401);
  }
  if (Number(request.headers.get("content-length") || 0) > MAX_PAYLOAD_BYTES) {
    return jsonResponse({ error: "Navigation data exceeds the 256 KB limit." }, 413);
  }

  let payload;
  try {
    payload = await request.json();
  } catch {
    return jsonResponse({ error: "Request body must be valid JSON." }, 400);
  }

  const serialized = JSON.stringify(payload?.edits);
  if (
    typeof serialized !== "string" ||
    new TextEncoder().encode(serialized).byteLength > MAX_PAYLOAD_BYTES
  ) {
    return jsonResponse({ error: "Navigation data exceeds the 256 KB limit." }, 413);
  }
  if (!isNavigationEdits(payload.edits)) {
    return jsonResponse({ error: "Navigation data has an invalid shape." }, 400);
  }

  const result = await env.NAVIGATION_DB
    .prepare(
      `INSERT INTO navigation_state (id, data, updated_at)
       VALUES (1, ?, CURRENT_TIMESTAMP)
       ON CONFLICT(id) DO UPDATE SET
         data = excluded.data,
         updated_at = CURRENT_TIMESTAMP`,
    )
    .bind(serialized)
    .run();

  if (!result.success) {
    return jsonResponse({ error: "Could not save navigation data." }, 500);
  }
  return jsonResponse({ saved: true, updatedAt: new Date().toISOString() });
}

export async function onRequest(context) {
  if (context.request.method === "GET") return onRequestGet(context);
  if (context.request.method === "PUT") return onRequestPut(context);
  return new Response(null, {
    status: 405,
    headers: { Allow: "GET, PUT" },
  });
}
