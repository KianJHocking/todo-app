"use client";

import { useOptimistic } from "react";
import Todo from "./todo";
import AddTodo from "./add-todo";
import type { Todo as TodoType } from "@/lib/interface";

export default function Todos({
  todos,
  groupId,
}: { todos: TodoType[]; groupId: number }) {
  const [optimisticTodos, addOptimisticTodo] = useOptimistic(
    todos,
    (state, newTodo: string) => [
      ...state,
      {
        id: Math.random().toString(), // Temporary ID
        task: newTodo,
        is_complete: false,
        group_id: groupId,
        inserted_at: new Date().toISOString(),
        user_id: "", // Temporary user_id
        is_pending: true, // Flag to indicate this is an optimistic update
      },
    ],
  );

  const incompleteTodos = optimisticTodos.filter((todo) => !todo.is_complete);
  const completeTodos = optimisticTodos.filter((todo) => todo.is_complete);

  return (
    <div className="flex-1 overflow-auto">
      <div className="flex flex-col">
        {incompleteTodos.map((todo) => (
          <Todo key={todo.id} todo={todo} />
        ))}
        {completeTodos.map((todo) => (
          <Todo key={todo.id} todo={todo} />
        ))}
        <AddTodo addOptimisticTodo={addOptimisticTodo} groupId={groupId} />
      </div>
    </div>
  );
}