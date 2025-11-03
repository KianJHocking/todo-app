"use client";

import { useState, useTransition } from "react";
import { Button } from "@/components/ui/button";
import TextareaAutosize from "react-textarea-autosize";
import { addTodo } from "@/actions/todos/actions";

type OptimisticAction =
  | { type: "add"; task: string }
  | { type: "update"; todo: any };
export default function AddTodo({
  setOptimisticTodo,
  groupId,
}: {
  setOptimisticTodo: (action: OptimisticAction) => void;
  groupId: number;
}) {
  const [task, setTask] = useState("");
  const [, startTransition] = useTransition();

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);
    const taskValue = task;
    if (taskValue.trim() === "") return;

    setTask("");
    startTransition(() => {
      setOptimisticTodo({ type: "add", task: taskValue });
    });
    addTodo(formData, groupId);
  };

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setTask(e.target.value);
  };

  return (
    <form onSubmit={handleSubmit} className="mt-4">
      <div className="flex flex-col gap-2">
        <TextareaAutosize
          name="task"
          value={task}
          onChange={handleChange}
          placeholder="Add new task"
          className="w-full p-2 bg-transparent border rounded-md focus-visible:ring-transparent"
          minRows={1}
        />
        <Button type="submit" className="w-full" disabled={!task.trim()}>
          Add Task
        </Button>
      </div>
    </form>
  );
}