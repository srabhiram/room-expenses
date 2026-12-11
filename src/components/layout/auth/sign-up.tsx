"use client";

import Link from "next/link";
import { useActionState } from "react";
import { signUp } from "@/app/(auth)/signup/actions";
import { Button } from "@/components/ui/button";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

export default function Signup() {
  const [state, formAction, isPending] = useActionState(signUp, { message: "" });

  return (
    <div className="px-2 flex flex-col gap-3">
      <div className="flex flex-1 flex-col gap-2">
        <h1 className="text-Text font-bold text-[30px]">Sign up</h1>
        <p className="text-muted text-[14px]">
          Create your account to start managing shared finances.
        </p>
      </div>

      <form action={formAction} className="flex flex-col gap-4">
        <FieldGroup>
          <Field>
            <FieldLabel htmlFor="name">Full name</FieldLabel>
            <Input id="name" name="name" autoComplete="name" required />
          </Field>

          <Field>
            <FieldLabel htmlFor="email">Email</FieldLabel>
            <Input id="email" name="email" type="email" autoComplete="email" required />
          </Field>

          <Field>
            <FieldLabel htmlFor="password">Password</FieldLabel>
            <Input
              id="password"
              name="password"
              type="password"
              autoComplete="new-password"
              minLength={8}
              placeholder="At least 8 characters"
              required
            />
          </Field>

          <Field>
            <FieldLabel htmlFor="confirm-password">Confirm Password</FieldLabel>
            <Input
              id="confirm-password"
              name="confirm-password"
              type="password"
              autoComplete="new-password"
              required
            />
          </Field>
        </FieldGroup>

        <Button type="submit" className="w-full" disabled={isPending}>
          {isPending ? "Creating account…" : "Create account"}
        </Button>

        <div role="status">{state.message}</div>
      </form>

      <Button type="button" variant="secondary" className="w-full" disabled>
        Continue with Google
      </Button>

      <p className="text-[14px]">
        Already have an account? <Link className="text-primary underline" href="/login">Log in</Link>
      </p>
    </div>
  );
}
