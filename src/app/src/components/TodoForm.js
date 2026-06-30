import { useState } from "react";

/**
 * TodoForm — controlled form for creating a new todo.
 *
 * Props:
 *   onSubmit   — async (description: string) => void
 *   submitting — bool, disables the form while the request is in-flight
 */
export function TodoForm({ onSubmit, submitting }) {
  const [description, setDescription] = useState("");
  const [validationError, setValidationError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    const trimmed = description.trim();

    if (!trimmed) {
      setValidationError("Description cannot be empty.");
      return;
    }

    setValidationError("");

    try {
      await onSubmit(trimmed);
      setDescription(""); // clear on success only
    } catch {
      // error is surfaced by the parent via the `error` prop on <App>
    }
  };

  return (
    <form className="todo-form" onSubmit={handleSubmit} noValidate>
      <div className="form-group">
        <label htmlFor="todo-description" className="form-label">
          Description
        </label>
        <input
          id="todo-description"
          type="text"
          className={`form-input ${validationError ? "form-input--error" : ""}`}
          placeholder="What needs to be done?"
          value={description}
          onChange={(e) => {
            setDescription(e.target.value);
            if (validationError) setValidationError("");
          }}
          disabled={submitting}
          autoComplete="off"
        />
        {validationError && (
          <span className="form-error" role="alert">
            {validationError}
          </span>
        )}
      </div>
      <button
        type="submit"
        className="btn btn--primary"
        disabled={submitting}
        aria-busy={submitting}
      >
        {submitting ? "Adding…" : "Add Todo"}
      </button>
    </form>
  );
}
