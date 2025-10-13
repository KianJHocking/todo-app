"use client";

import { useState, useTransition } from "react";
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

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault(); // Prevent new line on Enter
      (e.currentTarget.form as HTMLFormElement).requestSubmit();
    }
  };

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
    const value = e.target.value;
    // Prevent new lines from being manually entered
    if (task.trim() === "") {
      setTask(value.replace(/(\r\n|\n|\r)/gm, ""));
    } else {
      setTask(value);
    }
  };

  return (
    <form action={action}>
      <TextareaAutosize
        name="task"
        value={task}
        onChange={handleChange}
        onKeyDown={handleKeyDown}
        placeholder="Add new task"
        className="w-full p-0 bg-transparent border-none focus-visible:ring-transparent"
        minRows={1}
      />
    </form>
  );
}