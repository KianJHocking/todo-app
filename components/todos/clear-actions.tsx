"use client";

import { Button } from "@/components/ui/button";
import { deleteCompletedTodos, deleteAllTodos } from "@/actions/todos/actions";

export default function ClearActions({ groupId }: { groupId: number }) {
  return (
    <div className="flex items-center gap-2 border-t pt-2">
      <Button
        onClick={async () => {
          // Optimistically update UI or show loading state here
          await deleteCompletedTodos(groupId);
        }}
        size="sm"
        variant="outline"
      >
        Clear Completed Todos
      </Button>
      <Button
        onClick={async () => {
          // Optimistically update UI or show loading state here
          await deleteAllTodos(groupId);
        }}
        className="ml-auto"
        size="sm"
      >
        Clear All Todos
      </Button>
    </div>
  );
}