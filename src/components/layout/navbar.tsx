import Link from "next/link";
import { Button } from "../ui/button";
import { Suspense } from "react";
import { createClient } from "@/lib/supabase/server";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "../ui/dropdown-menu";
import { logout } from "@/app/(auth)/logout/actions";

export function Navbar() {
  return (
    <nav className="sticky top-0 z-50 flex justify-between items-center px-2 py-3 bg-Background">
      <Link href="/" className="text-xl font-bold text-primary">
        Room Ledger.
      </Link>
      <Suspense fallback={null}>
        <UserDetails />
      </Suspense>
    </nav>
  );
}

async function UserDetails() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) {
    return null;
  }
  const name = user.user_metadata.full_name || "User";

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={<button className={"bg-primary px-3 py-1 rounded-full"} />}
        className={"text-Surface"}
      >
        {name.charAt(0).toUpperCase()}
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuGroup>
          <DropdownMenuLabel>{name}</DropdownMenuLabel>
          <DropdownMenuLabel>{user.email}</DropdownMenuLabel>
          <DropdownMenuItem>Profile</DropdownMenuItem>
          <DropdownMenuItem>Billing</DropdownMenuItem>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuGroup>
          <DropdownMenuItem>Team</DropdownMenuItem>
          <DropdownMenuItem>Subscription</DropdownMenuItem>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuGroup>
          <form action={logout}>
            <DropdownMenuItem
              nativeButton
              closeOnClick
              render={<Button type="submit" />}
            >
              Log out
            </DropdownMenuItem>
          </form>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
