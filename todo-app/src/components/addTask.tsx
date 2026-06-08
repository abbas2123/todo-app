import { useState } from "react";

type AddTaskProps = {
  addTodo: (task: string) => void;
};
function AddTask({ addTodo }: AddTaskProps) {
  const [task, setTask] = useState<string>("");

  const handleSubmit = () => {
    if (!task.trim()) return;

    addTodo(task);
    setTask("");
  };
  return (
    <div className="flex gap-2">
      <input
        type="text"
        value={task}
        onChange={(e) => setTask(e.target.value)}
        placeholder="Enter task..."
        className="border p-2 rounded flex-1"
      />

      <button
        onClick={handleSubmit}
        className="bg-blue-500 text-white px-4 rounded"
      >
        Add
      </button>
    </div>
  );
}

export default AddTask;
