import { useState } from "react";
import AddTask from "./components/addTask";
import SearchBar from "./components/search";
type Todo = {
  id: number;
  text: string;
  completed: boolean;
};

function App() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const addTodo = (task: string) => {
    const newTodo: Todo = {
      id: Date.now(),
      text: task,
      completed: false,
    };

    setTodos([...todos, newTodo]);
  };

  const deleteTodo = (id: number) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };
const filteredTodos = todos.filter((todo) =>
  todo.text.toLowerCase().includes(searchTerm.toLowerCase()),
);
 console.log('dfdffdsfsd',filteredTodos);
  return (
    <div className="min-h-screen bg-slate-100 flex justify-center items-center">
      <div className="bg-white shadow-lg rounded-lg p-6 w-[500px]">
        <h1 className="text-3xl font-bold text-center mb-5">Todo App</h1>

        <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
        <AddTask addTodo={addTodo} />

        <ul className="mt-5 space-y-3">
          {filteredTodos.map((todo) => (
            <li
              key={todo.id}
              className="flex justify-between items-center border p-3 rounded"
            >
              <span>{todo.text}</span>

              <button
                className="bg-red-500 text-white px-3 py-1 rounded"
                onClick={() => deleteTodo(todo.id)}
              >
                Delete
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default App;
