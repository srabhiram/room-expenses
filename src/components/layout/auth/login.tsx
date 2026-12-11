import React from 'react';
import { Button } from "@/components/ui/button";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

export default function Login() {
  return (
    <div className="px-2 flex flex-col gap-3">
    <div className="flex flex-1 flex-col gap-2">
      <h1 className="text-Text font-bold text-[30px]">Sign in</h1>
      <p className="text-muted text-[14px]  ">
        Create your account to start managing shared finances.
      </p>
    </div>

    {/* form inputs */}

    <div className="flex flex-col gap-4">
      <FieldGroup>
        <Field>
          <FieldLabel htmlFor="name">Full name</FieldLabel>
          <Input name="name" placeholder="Abhiram" />
        </Field>

        <Field>
          <FieldLabel htmlFor="email">Email</FieldLabel>
          <Input name="email" placeholder="abhiram@email.com" />
        </Field>

        <Field>
          <FieldLabel htmlFor="password">Password</FieldLabel>
          <Input name="paswword" placeholder="At leasr 8 Characters" />
        </Field>
      </FieldGroup>

      <Button variant={"default"} className={"w-full"}>
        Sign In
      </Button>
      <Button variant={"secondary"} className={"w-full"}>
        Continue with Google
      </Button>

      <p className="text-[14px] text-primary">Forgot Password? Reset now.</p>
    </div>
  </div>
  )
}
