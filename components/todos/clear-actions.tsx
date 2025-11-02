"use client";

import { Button } from "@/components/ui/button";
import { deleteCompletedTodos } from "@/actions/todos/actions";

export default function ClearActions({ groupId }: { groupId: number }) {
  return (
    <div className="flex items-center border-t pt-2">
      <Button
        onClick={async () => {
          // Optimistically update UI or show loading state here
          await deleteCompletedTodos(groupId);
        }}
        variant="outline"
      >
        Clear Completed Todos
      </Button>
    </div>
  );
}