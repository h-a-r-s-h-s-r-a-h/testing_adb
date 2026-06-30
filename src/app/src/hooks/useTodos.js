import { useState, useEffect, useCallback } from "react";
import { fetchTodos, createTodo } from "../services/todoService";

/**
 * useTodos — encapsulates all todo state and side-effects.
 *
 * Returns:
 *   todos       — current list of todo items
 *   loading     — true while the initial list is being fetched
 *   submitting  — true while a create request is in-flight
 *   error       — most recent error message, or null
 *   addTodo     — async function(description) → creates a todo and refreshes the list
 */
export function useTodos() {
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);

  const loadTodos = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchTodos();
      setTodos(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadTodos();
  }, [loadTodos]);

  const addTodo = useCallback(async (description) => {
    setSubmitting(true);
    setError(null);
    try {
      await createTodo(description);
      // Re-fetch the full list from MongoDB so the UI always reflects
      // the true state of the database, not just local assumptions.
      await loadTodos();
    } catch (err) {
      setError(err.message);
      throw err; // re-throw so TodoForm keeps the input text intact
    } finally {
      setSubmitting(false);
    }
  }, [loadTodos]);

  return { todos, loading, submitting, error, addTodo };
}
