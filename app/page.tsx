import { redirect } from "next/navigation";
import { createClient } from "@/utils/supabase/server";

import SignOutButton from "@/components/auth/signout-button";
import AddGroup from "@/components/groups/AddGroup";

export default async function Home() {
  const supabase = await createClient();

  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  if (error || !user) {
    redirect("/signin");
  }

  // Find the user's first group to redirect to.
  const { data: firstGroup, error: groupsError } = await supabase
    .from("groups")
    .select("id")
    .eq("user_id", user.id)
    .order("created_at", { ascending: true })
    .limit(1)
    .single();

  if (groupsError) {
    console.error("Error fetching group:", groupsError.message);
  }

  if (firstGroup?.id) {
    redirect(`/group/${firstGroup.id}`);
  }

  // If no groups exist, show a welcome message and the AddGroup component.
  return (
    <main className="min-h-screen flex flex-col gap-4 items-center justify-center">
      <h1 className="text-2xl font-semibold">Welcome to your To-Do App!</h1>
      <p>Create a group to get started.</p>
      <AddGroup />
      <SignOutButton />
    </main>
  );
}