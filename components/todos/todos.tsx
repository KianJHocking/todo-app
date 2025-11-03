"use client";

import { useOptimistic, useTransition } from "react";
import TodoItem from "./todo";
import AddTodoForm from "./add-todo";
import type { Todo as TodoType } from "@/lib/interface";
import {
  onCheckChange,
  deleteTodo,
  deleteCompletedTodos,
} from "@/actions/todos/actions";
import ClearActions from "./clear-actions";

export type OptimisticTodoAction =
  | { type: "add"; task: string }
  | { type: "update"; todo: TodoType }
  | { type: "delete"; id: number }
  | { type: "clear_completed" };

export default function Todos({
  todos,
  groupId,
}: { todos: TodoType[]; groupId: number }) {
  const [, startTransition] = useTransition();
  const [optimisticTodos, setOptimisticTodo] = useOptimistic(
    todos,
    (state: TodoType[], action: OptimisticTodoAction) => {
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
      if (action.type === "delete") {
        return state.filter((t) => t.id !== action.id);
      }
      if (action.type === "clear_completed") {
        return state.filter((t) => !t.is_complete);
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

  const handleDeleteTodo = (id: number, groupId: number) => {
    startTransition(async () => {
      setOptimisticTodo({ type: "delete", id });
      await deleteTodo(id, groupId);
    });
  };

  const handleClearCompleted = (groupId: number) => {
    startTransition(async () => {
      setOptimisticTodo({ type: "clear_completed" });
      await deleteCompletedTodos(groupId);
    });
  };

  return (
    <>
      <div className="flex-1 overflow-auto">
        <div className="flex flex-col">
        {incompleteTodos.map((todo) => (
            <TodoItem
              key={todo.id}
              todo={todo}
              onCheckChange={handleCheckChange}
              onDelete={handleDeleteTodo}
            />
        ))}
        {completeTodos.map((todo) => (
            <TodoItem
              key={todo.id}
              todo={todo}
              onCheckChange={handleCheckChange}
              onDelete={handleDeleteTodo}
            />
        ))}
          <AddTodoForm setOptimisticTodo={setOptimisticTodo} groupId={groupId} />
        </div>
      </div>
      <ClearActions groupId={groupId} onClear={handleClearCompleted} />
    </>
  );
}