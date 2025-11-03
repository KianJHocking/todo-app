
"use client";

import { Button } from "@/components/ui/button";
import { IoClose } from "react-icons/io5";
import type { Todo } from "@/lib/interface";

export default function DeleteTodo({
  todo,
  onDelete,
}: {
  todo: Todo;
  onDelete: (id: number, groupId: number) => void;
}) {
  return (
    <Button
      variant="ghost"
      size="icon"
      className="w-4 h-4"
      disabled={todo.is_pending}
      onClick={() => onDelete(todo.id, todo.group_id!)}
    >
      <IoClose />
    </Button>
  );
}