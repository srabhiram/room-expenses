"use server";

import { createClient } from "@/lib/supabase/server";

export async function signUp(
  _previous: { message: string },
  formData: FormData,
) {
  const name = String(formData.get("name") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");
  const confirmation = String(formData.get("confirm-password") ?? "");

  if (!name || !email || password.length < 8) {
    return {
      message: "Enter your name, email, and a password of at least 8 characters.",
    };
  }

  if (password !== confirmation) {
    return { message: "Passwords do not match." };
  }

  const supabase = await createClient();
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: { data: { full_name: name } },
  });

  if (error) {
    return {
      message: "Couldn’t create your account. Check your details and try again.",
    };
  }

  return {
    message: data.session
      ? "Your account is ready. You’re signed in."
      : "Check your email for a confirmation link.",
  };
}
