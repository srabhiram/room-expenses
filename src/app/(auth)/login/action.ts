"use server";

import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";

type LoginState = {
  message: string;
};

export async function loginAction(
  _previous: LoginState,
  formData: FormData,
): Promise<LoginState> {
  const email = String(formData.get("email") ?? "").trim();

  const password = String(formData.get("password") ?? "").trim();

  console.log(email,password)
  if (!email || !password) {
    return {
      message: " Email and password are required",
    };
  }

  const supabase = await createClient();

  const { error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });
  if (error) {
    if (error.code === "email_not_confirmed") {
      return { message: "Please verify your email first." };
    }

    return { message: "Invalid email or password." };
  }
  redirect("/room");
}
