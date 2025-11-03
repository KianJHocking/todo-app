"use client";

import TodoData from "./todo-data";
import TodoCheckbox from "./todo-checkbox";
import DeleteTodo from "./delete-todo";

import type { Todo } from "@/lib/interface";

export default function Todo({
  todo,
  onCheckChange,
}: {
  todo: Todo;
  onCheckChange: (todo: Todo) => void;
}) {
  return (
    <div className="flex items-center gap-2 border-b border-gray-200 dark:border-gray-800 py-2">
      <div className="flex-1 flex items-center gap-2 min-w-0">
        <TodoCheckbox todo={todo} onCheckChange={onCheckChange} />
        <TodoData todo={todo} />
      </div>
      <DeleteTodo id={todo.id} groupId={todo.group_id!} />
    </div>
  );
}