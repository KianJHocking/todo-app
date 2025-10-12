import { redirect } from "next/navigation";
import { createClient } from "@/utils/supabase/server";

import Todos from "@/components/todos/todos";
import ClearActions from "@/components/todos/clear-actions";
import SignOutButton from "@/components/auth/signout-button";
import GroupSelector from "@/components/todos/GroupSelector"; // This path is correct
import AddGroup from "@/components/groups/AddGroup";

interface PageProps {
  params: { groupId: string };
  searchParams: { [key: string]: string | string[] | undefined };
}

export default async function GroupPage({ params }: PageProps) {
  const supabase = await createClient();

  const { data: { user }, error } = await supabase.auth.getUser();

  if (error || !user) {
    redirect("/signin");
  }

  const awaited_params = await params;

  const groupId = parseInt(awaited_params.groupId, 10);

  // Fetch all groups for the selector
  const { data: groups, error: groupsError } = await supabase
    .from("groups")
    .select("*")
    .eq("user_id", user.id);

  if (groupsError) {
    console.error("Error fetching groups:", groupsError.message);
  }

  const { data: todos, error: todosError } = await supabase
    .from("todos")
    .select("*")
    .eq("group_id", groupId)
    .order("inserted_at", { ascending: true });

  if (todosError) {
    console.error("Error fetching todos:", todosError.message);
  }

  return (
    <main className="min-h-screen flex flex-col gap-4 items-center justify-center">
      <div className="w-full max-w-2xl flex flex-col border rounded-lg shadow-lg p-4">
        <div className="flex flex-col gap-2 pb-4">
          {groups && groups.length > 0 && (
            <GroupSelector groups={groups} currentGroupId={groupId} />
          )}
          <AddGroup />
        </div>
        <Todos todos={todos ?? []} groupId={groupId} />
        <ClearActions />
      </div>
      <SignOutButton />
    </main>
  );
}