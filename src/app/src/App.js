
import { useTodos } from "./hooks/useTodos";
import { TodoForm } from "./components/TodoForm";
import { TodoList } from "./components/TodoList";

function App() {
  const { todos, loading, submitting, error, addTodo } = useTodos();

  return (
    <div className="app">
      <header className="app-header">
        <h1 className="app-title">Todo App</h1>
      </header>

      <main className="app-main">
        <section className="card" aria-labelledby="create-heading">
          <h2 id="create-heading" className="card__title">
            Create a Todo
          </h2>
          <TodoForm onSubmit={addTodo} submitting={submitting} />
          {error && (
            <p className="error-banner" role="alert">
              {error}
            </p>
          )}
        </section>

        <section className="card" aria-labelledby="list-heading">
          <h2 id="list-heading" className="card__title">
            All Todos
          </h2>
          <TodoList todos={todos} loading={loading} />
        </section>
      </main>
    </div>
  );
}

export default App;
