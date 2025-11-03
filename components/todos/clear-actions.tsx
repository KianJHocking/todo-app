"use client";

import { Button } from "@/components/ui/button";

export default function ClearActions({
  groupId,
  onClear,
}: {
  groupId: number;
  onClear: (groupId: number) => void;
}) {
  return (
    <div className="flex items-center border-t pt-2">
      <Button onClick={() => onClear(groupId)} variant="outline">
        Clear Completed Todos
      </Button>
    </div>
  );
}