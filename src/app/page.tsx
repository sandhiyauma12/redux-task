import AddTodo from "@/components/addTodo";
import Todos from "@/components/todos";

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-items-center min-h-screen p-8 gap-4">
      <AddTodo />
      <Todos />
    </div>
  );
}
