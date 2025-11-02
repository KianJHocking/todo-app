"use client";

import { useState, useTransition } from "react";
import { Button } from "@/components/ui/button";
import TextareaAutosize from "react-textarea-autosize";
import { addTodo } from "@/actions/todos/actions";

export default function AddTodo({
  addOptimisticTodo,
  groupId,
}: {
  addOptimisticTodo: (action: string) => void;
  groupId: number;
}) {
  const [task, setTask] = useState("");
  const [, startTransition] = useTransition();

  const action = (formData: FormData) => {
    const taskValue = formData.get("task") as string;
    if (taskValue.trim() === "") return;

    startTransition(() => {
      addOptimisticTodo(taskValue);
      addTodo(formData, groupId);
      setTask("");
    });
  };

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setTask(e.target.value);
  };

  return (
    <form action={action} className="mt-4">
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