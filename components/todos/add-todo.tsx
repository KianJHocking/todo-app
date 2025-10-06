"use client";

import { useRef } from "react";
import { Input } from "@/components/ui/input";
import { addTodo } from "@/actions/todos/actions";

export default function AddTodo() {
  const ref = useRef<HTMLFormElement>(null);

  return (
    <form
      className="flex outline-none items-center"
      ref={ref}
      action={async (formData) => {
        await addTodo(formData);
        ref.current?.reset();
      }}
    >
      <Input
        id="task"
        className="p-0 border-none focus-visible:ring-transparent"
        name="task"
        placeholder="Add new task"
        required
      />
    </form>
  );
}