"use client";

import TodoData from "./todo-data";
import TodoCheckbox from "./todo-checkbox";
import DeleteTodo from "./delete-todo";

import type { Todo } from "@/lib/interface";

export default function TodoItem({
  todo,
  onCheckChange,
  onDelete,
}: {
  todo: Todo;
  onCheckChange: (todo: Todo) => void;
  onDelete: (id: number, groupId: number) => void;
}) {
  return (
    <div className="flex items-center gap-2 border-b border-gray-200 dark:border-gray-800 py-2">
      <div className="flex-1 flex items-center gap-2 min-w-0">
        <TodoCheckbox todo={todo} onCheckChange={onCheckChange} />
        <TodoData todo={todo} />
      </div>
      <DeleteTodo todo={todo} onDelete={onDelete} />
    </div>
  );
}