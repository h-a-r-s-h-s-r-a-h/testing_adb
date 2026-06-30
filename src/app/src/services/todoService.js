/**
 * todoService.js
 *
 * Thin abstraction over the backend API.
 * All network concerns live here — components and hooks stay pure.
 */

const API_BASE = "http://localhost:8000";

/**
 * Fetch all todo items.
 * @returns {Promise<Array<{id: string, description: string}>>}
 */
export async function fetchTodos() {
  const response = await fetch(`${API_BASE}/todos/`);
  if (!response.ok) {
    throw new Error(`Failed to fetch todos (${response.status})`);
  }
  return response.json();
}

/**
 * Create a new todo item.
 * @param {string} description
 * @returns {Promise<{id: string, description: string}>}
 */
export async function createTodo(description) {
  const response = await fetch(`${API_BASE}/todos/`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ description }),
  });

  if (!response.ok) {
    const body = await response.json().catch(() => ({}));
    throw new Error(body.error || `Failed to create todo (${response.status})`);
  }

  return response.json();
}
