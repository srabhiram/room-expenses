"use client"
import React, { useActionState } from "react";
import { Button } from "@/components/ui/button";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { loginAction } from "@/app/(auth)/login/action";

export default function Login() {
  const [state, formAction, isPending] = useActionState(loginAction, {
    message: "",
  });


  return (
    <div className="px-2 flex flex-col gap-3">
      <div className="flex flex-1 flex-col gap-2">
        <h1 className="text-Text font-bold text-[30px]">Sign in</h1>
        <p className="text-muted text-[14px]  ">
          Create your account to start managing shared finances.
        </p>
      </div>

      {/* form inputs */}

      <form action={formAction} className="flex flex-col gap-4">
        <FieldGroup>
          <Field>
            <FieldLabel htmlFor="email">Email</FieldLabel>
            <Input name="email" 
            type="email"
            autoComplete="email"
            required
            placeholder="your@email.com" />
          </Field>

          <Field>
            <FieldLabel htmlFor="password">Password</FieldLabel>
            <Input name="password" 
            type="password"
            autoComplete="new-password"
            required
            placeholder="********" />
          </Field>
        </FieldGroup>
    <div>{state.message}</div>
        <Button type="submit" variant={"default"} className={"w-full"}>
          Sign In
        </Button>
        <Button variant={"secondary"} disabled className={"w-full"}>
          Continue with Google
        </Button>

        <p className="text-[14px] text-primary">Forgot Password? Reset now.</p>
      </form>
    </div>
  );
}
