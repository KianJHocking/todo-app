"use client";

import { useTransition } from "react";
import { Button } from "@/components/ui/button";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

export default function ClearActions({
  groupId,
  onClear,
}: {
  groupId: number;
  onClear: (groupId: number) => void;
}) {
  const [isPending, startTransition] = useTransition();

  const handleClear = () => {
    startTransition(() => {
      onClear(groupId);
    });
  };

  return (
    <div className="flex items-center border-t pt-2">
      <AlertDialog>
        <AlertDialogTrigger asChild>
          <Button variant="outline">Clear Completed Todos</Button>
        </AlertDialogTrigger>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This will permanently delete all completed todos in this group. This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleClear} disabled={isPending}>
              {isPending ? "Clearing..." : "Continue"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}