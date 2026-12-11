import Link from "next/link";
import { Button } from "../ui/button";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../ui/card";

export function LandingPage() {
  return (
    <main className=" flex w-full flex-1 flex-col gap-4 px-2 pb-2">


      <div className="flex flex-col">
        <h1 className="text-[30px] font-bold text-Text text-start">Live together.</h1>
        <h1 className="text-[30px] font-bold text-Text">Spend Smarter.</h1>
        <p className="py-1 text-[14px] text-muted">
          The simpler way to manage shared rent, groceries, bills and everyday
          life with your roommates.
        </p>
      </div>

      {/* buttons */}
      <div className="flex w-full flex-col items-center gap-2">
        <Link href="/signup" className="w-full">
          <Button variant="default" className="w-full">
            Get Started
          </Button>
        </Link>
        <Link href="/login" className="w-full">
          <Button variant="secondary" className="w-full">
            Sign in
          </Button>
        </Link>
      </div>

{/* cards */}
      <Card size="sm" className="w-full">
        <CardHeader>
          <CardTitle>Every rupee accounted for</CardTitle>
          <CardDescription>
          Track shared expenses, individual payments and transparent budgets.
          </CardDescription>
        </CardHeader>
      </Card>

      <Card size="sm" className="w-full">
        <CardHeader>
          <CardTitle>Split fairly</CardTitle>
          <CardDescription>
            Choose participants and configure different contribution targets.
          </CardDescription>
        </CardHeader>
      </Card>

      <Card size="sm" className="w-full">
        <CardHeader>
          <CardTitle>A calmer shared home</CardTitle>
          <CardDescription>
          Manage chores, rules and group decisions together.
          </CardDescription>
        </CardHeader>
      </Card>

      <Button variant="default" className={"w-full"}>
        Create your free account
      </Button>
    </main>
  );
}


