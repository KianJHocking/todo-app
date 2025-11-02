import { redirect } from "next/navigation";
import { createClient } from "@/utils/supabase/server";

import Todos from "@/components/todos/todos";
import ClearActions from "@/components/todos/clear-actions";
import SignOutButton from "@/components/auth/signout-button";
import GroupSelector from "@/components/todos/GroupSelector";
import AddGroup from "@/components/groups/AddGroup";
import DeleteGroup from "@/components/groups/DeleteGroup";

// Define a type for the page props. In Next.js 15+, `params` is a promise.
interface GroupPageProps {
  params: Promise<{ groupId: string }>;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}

export default async function GroupPage({ params }: GroupPageProps) {
  const supabase = await createClient();

  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  if (error || !user) {
    redirect("/signin");
  }

  // In Next.js 15+, the `params` object is a Promise and must be awaited.
  const resolvedParams = await params;
  const groupId = parseInt(resolvedParams.groupId, 10);

  // Fetch all groups for the selector
  const { data: groups, error: groupsError } = await supabase
    .from("groups")
    .select("*")
    .eq("user_id", user.id);

  if (groupsError) {
    console.error("Error fetching groups:", groupsError.message);
  }

  // Fetch todos for the current group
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
          <div className="flex items-center gap-2">
            <AddGroup />
            <DeleteGroup groupId={groupId} />
          </div>
        </div>
        <Todos todos={todos ?? []} groupId={groupId} />
        <ClearActions groupId={groupId} />
      </div>
      <SignOutButton />
    </main>
  );
}
