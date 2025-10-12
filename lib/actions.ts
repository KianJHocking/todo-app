"use server";

import { createClient } from "@/utils/supabase/server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export async function addGroup(formData: FormData) {
  const supabase = await createClient();
  const name = formData.get("name") as string;

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (user) {
    const { data: newGroup, error } = await supabase
      .from("groups")
      .insert({ name, user_id: user.id })
      .select()
      .single();

    if (error) {
      console.error("Error adding group:", error.message);
      throw new Error(error.message);
    }

    revalidatePath("/");
    redirect(`/group/${newGroup.id}`);
  }
}