"use client";

import { useState, useEffect, useTransition } from "react";
import TextareaAutosize from "react-textarea-autosize";
import { addTodo } from "@/actions/todos/actions.ts";

export default function AddTodo({
  addOptimisticTodo,
  groupId,
}: {
  addOptimisticTodo: (action: string) => void;
  groupId: number;
}) {
  const [task, setTask] = useState("");
  const [isPending, startTransition] = useTransition();

  useEffect(() => {
    // Don't do anything if the input is empty.
    if (task.trim() === "") {
      return;
    }

    // Set a timeout to create the todo after the user stops typing.
    const debounceTimeout = setTimeout(() => {
      startTransition(() => {
        // Optimistically add the todo to the UI.
        addOptimisticTodo(task);

        // Create FormData and call the server action.
        const formData = new FormData();
        formData.append("task", task);
        addTodo(formData, groupId);

        // Clear the input field.
        setTask("");
      });
    }, 3000); // 3-second delay

    // This cleanup function runs every time the `task` state changes,
    // resetting the timer.
    return () => clearTimeout(debounceTimeout);
  }, [task, addOptimisticTodo, groupId]);

  return (
    <TextareaAutosize
      value={task}
      onChange={(e) => setTask(e.target.value)}
      placeholder="Add new task"
      className="w-full p-0 bg-transparent border-none focus-visible:ring-transparent"
      minRows={1}
    />
  );
}