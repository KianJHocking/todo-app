"use client";

import { useOptimistic, useTransition } from "react";
import Todo from "./todo";
import AddTodo from "./add-todo";
import type { Todo as TodoType } from "@/lib/interface";
import { onCheckChange } from "@/actions/todos/actions";

type OptimisticAction =
  | { type: "add"; task: string }
  | { type: "update"; todo: TodoType };

export default function Todos({
  todos,
  groupId,
}: { todos: TodoType[]; groupId: number }) {
  const [, startTransition] = useTransition();
  const [optimisticTodos, setOptimisticTodo] = useOptimistic(
    todos,
    (state: TodoType[], action: OptimisticAction) => {
      if (action.type === "add") {
        return [
          ...state,
          {
            id: Math.random(),
            task: action.task,
            is_complete: false,
            group_id: groupId,
            inserted_at: new Date().toISOString(),
            user_id: "",
            is_pending: true,
          },
        ];
      }
      if (action.type === "update") {
        return state.map((t) =>
          t.id === action.todo.id
            ? { ...t, is_complete: !t.is_complete }
            : t
        );
      }
      return state;
    }
  );

  const incompleteTodos = optimisticTodos.filter((todo) => !todo.is_complete);
  const completeTodos = optimisticTodos.filter((todo) => todo.is_complete);

  const handleCheckChange = (todo: TodoType) => {
    startTransition(async () => {
      setOptimisticTodo({ type: "update", todo });
      await onCheckChange(todo);
    });
  };

  return (
    <div className="flex-1 overflow-auto">
      <div className="flex flex-col">
        {incompleteTodos.map((todo) => (
          <Todo key={todo.id} todo={todo} onCheckChange={handleCheckChange} />
        ))}
        {completeTodos.map((todo) => (
          <Todo key={todo.id} todo={todo} onCheckChange={handleCheckChange} />
        ))}
        <AddTodo setOptimisticTodo={setOptimisticTodo} groupId={groupId} />
      </div>
    </div>
  );
}