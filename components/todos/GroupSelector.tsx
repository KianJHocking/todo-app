"use client";

import { useCallback } from "react";
import { useRouter } from "next/navigation";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { Group } from "@/lib/interface";

export default function GroupSelector({
  groups,
  currentGroupId,
}: {
  groups: Group[];
  currentGroupId: number;
}) {
  const router = useRouter();

  const handleValueChange = useCallback((groupId: string) => {
    router.push(`/group/${groupId}`);
  }, [router]);

  return (
    <Select onValueChange={handleValueChange} defaultValue={String(currentGroupId)}>
      <SelectTrigger className="w-full border-none text-lg font-semibold focus:ring-0">
        <SelectValue placeholder="Select a group" />
      </SelectTrigger>
      <SelectContent>
        {groups.map((group) => (
          <SelectItem key={group.id} value={String(group.id)}>
            {group.name}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}