"use client";

import Link from "next/link";
import { useActionState } from "react";
import { signUp, verifySignupCode } from "@/app/(auth)/signup/actions";
import { Button } from "@/components/ui/button";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

export default function Signup() {
  const [state, formAction, isPending] = useActionState(signUp, { message: "" });

  if (state.verificationEmail) {
    return <VerifyEmailForm email={state.verificationEmail} />;
  }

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

function VerifyEmailForm({ email }: { email: string }) {
  const [message, formAction, isPending] = useActionState(
    verifySignupCode.bind(null, email),
    "",
  );

  return (
    <div className="px-2 flex flex-col gap-3">
      <h1 className="text-Text font-bold text-[30px]">Verify your email</h1>
      <p className="text-muted text-[14px]">
        Enter the code we sent to {email}.
      </p>

      <form action={formAction} className="flex flex-col gap-4">
        <Field>
          <FieldLabel htmlFor="code">Verification code</FieldLabel>
          <Input
            id="code"
            name="code"
            inputMode="numeric"
            autoComplete="one-time-code"
            pattern="[0-9]+"
            required
          />
        </Field>
        <Button type="submit" className="w-full" disabled={isPending}>
          {isPending ? "Verifying…" : "Verify email"}
        </Button>
        <div role="status">{message}</div>
      </form>
    </div>
  );
}
