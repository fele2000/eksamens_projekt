export async function fetchGet(endpoint) {
  const response = await fetch(endpoint);
  return await response.json();
}

export async function fetchPost(endpoint, body = {}) {
  const response = await fetch(endpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  return await response.json();
}

export async function fetchDelete(endpoint) {
  const response = await fetch(endpoint, { method: "DELETE" });
  return await response.json();
}
