import Link from "next/link";
import { Button } from "../ui/button";


export function Navbar() {
  return (
    <nav className="sticky top-0 z-50 flex justify-between items-center px-2 py-3 bg-Background">
      <Link href="/" className="text-xl font-bold text-primary">
        Room Ledger.
      </Link>

    </nav>
  );
}
