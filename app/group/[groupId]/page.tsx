import { redirect } from "next/navigation";
import { createClient } from "@/utils/supabase/server";

import Todos from "@/components/todos/todos";
import ClearActions from "@/components/todos/clear-actions";
import SignOutButton from "@/components/auth/signout-button";

export default async function GroupPage({
  params,
}: {
  params: { groupId: string };
}) {
  const supabase = await createClient();

  const { data, error } = await supabase.auth.getUser();

  if (error || !data?.user) {
    redirect("/signin");
  }

  const groupId = parseInt(params.groupId, 10);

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
      <div className="flex flex-col max-w-2xl border rounded-lg shadow-lg p-4">
        <div className="flex items-center gap-4 pb-4">
          <CheckCircleIcon className="h-8 w-8 text-gray-500 dark:text-gray-400" />
          <h1 className="font-semibold text-2xl">Todos</h1>
        </div>
        <Todos todos={todos ?? []} groupId={groupId} />
        <ClearActions />
      </div>
      <SignOutButton />
    </main>
  );
}