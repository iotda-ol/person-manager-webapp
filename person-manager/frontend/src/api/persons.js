// src/api/persons.js — API client for Person Manager

const BASE = "/api";

async function request(path, options = {}) {
  const res = await fetch(`${BASE}${path}`, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || "API error");
  return data;
}

export const api = {
  list: (params = {}) => {
    const qs = new URLSearchParams(params).toString();
    return request(`/persons${qs ? "?" + qs : ""}`);
  },
  get:    (id)      => request(`/persons/${id}`),
  create: (body)    => request("/persons", { method: "POST", body: JSON.stringify(body) }),
  update: (id, body)=> request(`/persons/${id}`, { method: "PUT", body: JSON.stringify(body) }),
  delete: (id)      => request(`/persons/${id}`, { method: "DELETE" }),
  random: ()        => request("/persons/random", { method: "POST" }),
};
