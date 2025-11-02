"use server";

import { redirect } from "next/navigation";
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

export async function editTodo(todo: Todo) {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  const { error } = await supabase
    .from("todos")
    .update({ task: todo.task })
    .eq("id", todo.id)
    .eq("user_id", user?.id)
    .select();

  if (error) {
    throw new Error(error.message);
  }

  revalidatePath(`/group/${todo.group_id}`);
}

export async function deleteGroup(groupId: number) {
  const supabase = await createClient();

  // First, delete all todos in the group.
  // This is important if you don't have cascading deletes set up in your database.
  const { error: todosError } = await supabase
    .from("todos")
    .delete()
    .eq("group_id", groupId);

  if (todosError) {
    throw new Error(`Failed to delete todos for group: ${todosError.message}`);
  }

  // Then, delete the group itself.
  const { error: groupError } = await supabase
    .from("groups")
    .delete()
    .eq("id", groupId);

  if (groupError) {
    throw new Error(`Failed to delete group: ${groupError.message}`);
  }

  redirect("/"); // Redirect to the homepage after deletion.
}

export async function deleteTodo(id: number, groupId: number) {
  const supabase = await createClient();

  const { error } = await supabase.from("todos").delete().eq("id", id);

  if (error) {
    throw new Error(error.message);
  }

  revalidatePath(`/group/${groupId}`);
}

export async function deleteCompletedTodos(groupId: number) {
  const supabase = await createClient();

  const { error } = await supabase
    .from("todos")
    .delete()
    .eq("is_complete", true)
    .eq("group_id", groupId);

  if (error) {
    throw new Error(error.message);
  }

  revalidatePath(`/group/${groupId}`);
}

export async function onCheckChange(todo: Todo) {
  const supabase = await createClient();

  const { error } = await supabase
    .from("todos")
    .update({ is_complete: !todo?.is_complete })
    .eq("id", todo?.id)
    .select();

  if (error) {
    throw new Error(error.message);
  }

  revalidatePath(`/group/${todo.group_id}`);
}