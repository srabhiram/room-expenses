"use server";

import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

type SignupState = {
  message: string;
  verificationEmail?: string;
};

export async function signUp(
  _previous: SignupState,
  formData: FormData,
): Promise<SignupState> {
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

  if (data.session) {
    redirect("/");
  }

  return { message: "", verificationEmail: email };
}

export async function verifySignupCode(email: string, _previous: string, formData: FormData) {
  const token = String(formData.get("code") ?? "").trim();

  if (!email || !/^\d+$/.test(token)) {
    return "Enter the verification code from your email.";
  }

  const supabase = await createClient();
  const { error } = await supabase.auth.verifyOtp({ email, token, type: "email" });

  if (error) {
    return "Couldn’t verify that code. Check your latest email and try again.";
  }

  redirect("/");
}
