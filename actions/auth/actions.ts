"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/utils/supabase/server";
import { redirect } from "next/navigation";

export async function signup(formData: FormData) {
  console.log("--- Running signup server action ---");
  const supabase = await createClient();

  const data = {
    email: formData.get("email") as string,
    password: formData.get("password") as string,
  };

  console.log("Form data:", data);

  const { error } = await supabase.auth.signUp(data);

  console.log("DONE SIGNUP");
  if (error) {
    console.error("Sign up error:", error);
    // Redirect to an error page with a more informative message
    return redirect(`/error?message=${encodeURIComponent(error.message)}`);
  }

  revalidatePath("/", "layout");
  redirect("/signin");
}

export async function signin(formData: FormData) {
  console.log("--- Running signin server action ---");
  const supabase = await createClient();

  const data = {
    email: formData.get("email") as string,
    password: formData.get("password") as string,
  };

  console.log("Form data:", data);

  const { error } = await supabase.auth.signInWithPassword(data);

  if (error) {
    console.error("Sign in error:", error);
    return redirect(`/error?message=${encodeURIComponent(error.message)}`);
  }

  revalidatePath("/", "layout");
  console.log("Sign in successful, redirecting...");
  redirect("/");
}

export async function signout() {
  const supabase = await createClient();

  let { error } = await supabase.auth.signOut();

  if (error) {
    throw new Error(error.message);
  }

  redirect("/signin");
}
