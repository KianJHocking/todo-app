"use client";

import { Checkbox } from "@/components/ui/checkbox";
import type { Todo } from "@/lib/interface";

export default function TodoCheckbox({
  todo,
  onCheckChange,
}: {
  todo: Todo;
  onCheckChange: (todo: Todo) => void;
}) {
  return (
    <Checkbox
      className="mt-0.5 w-5 h-5"
      id={todo?.id as unknown as string}
      checked={todo?.is_complete}
      disabled={todo.is_pending}
      onCheckedChange={() => onCheckChange(todo)}
    />
  );
}