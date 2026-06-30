/**
 * TodoList — renders the list of todos or appropriate empty/loading states.
 *
 * Props:
 *   todos   — Array<{id: string, description: string}>
 *   loading — bool
 */
export function TodoList({ todos, loading }) {
  if (loading) {
    return <p className="todo-list__status">Loading todos…</p>;
  }

  if (todos.length === 0) {
    return (
      <p className="todo-list__status todo-list__status--empty">
        No todos yet. Add one above!
      </p>
    );
  }

  return (
    <ul className="todo-list" aria-label="Todo items">
      {todos.map((todo) => (
        <li key={todo.id} className="todo-item">
          <span className="todo-item__bullet" aria-hidden="true">✓</span>
          {todo.description}
        </li>
      ))}
    </ul>
  );
}
