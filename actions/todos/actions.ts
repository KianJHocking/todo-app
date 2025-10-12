"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/utils/supabase/server";
import { Todo } from "@/lib/interface";

export async function addTodo(formData: FormData, groupId: number) {
  const supabase = await createClient();
  const task = formData.get("task") as string;
  if (!groupId) throw new Error("Group ID is required.");

  console.log("Server: Received task to add:", task);

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (user) {
    const { error } = await supabase
      .from("todos")
      .insert({ task, user_id: user.id, group_id: groupId, inserted_at: new Date().toISOString() });

    if (error) {
      console.error("Supabase error:", error.message);
      // Optionally, you could throw the error to see it on the client
      // throw new Error(error.message);
    } else {
      revalidatePath(`/group/${groupId}`);
    }
  }
}