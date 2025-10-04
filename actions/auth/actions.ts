"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/utils/supabase/server";
import { redirect } from "next/navigation";
import { createClient } from "@/utils/supabase/server";

export async function signup(formData: FormData) {
  console.log("--- Running signup server action ---");
  const supabase = createClient();

  const data = {
    email: formData.get("email") as string,
    password: formData.get("password") as string,
  };

  console.log("Form data:", data);

  const { error } = await supabase.auth.signUp(data);

  if (error) {
    throw new Error(error.message);
    console.error("Sign up error:", error);
    redirect("/error");
  }

  revalidatePath("/", "layout");
  redirect("/signin");
  console.log("Sign up successful, redirecting...");
  redirect("/");
}

export async function signin(formData: FormData) {
  console.log("--- Running signin server action ---");
  const supabase = createClient();

  const data = {
    email: formData.get("email") as string,
    password: formData.get("password") as string,
  };

  console.log("Form data:", data);

  const { error } = await supabase.auth.signInWithPassword(data);

  if (error) {
    throw new Error(error.message);
    console.error("Sign in error:", error);
    redirect("/error");
  }

  revalidatePath("/", "layout");
  console.log("Sign in successful, redirecting...");
  redirect("/");
}

export async function signout() {
  const supabase = createClient();

  let { error } = await supabase.auth.signOut();

  if (error) {
    throw new Error(error.message);
  }

  redirect("/signin");
}
