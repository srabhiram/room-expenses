import type { ReactNode } from "react";

export function MobileOnly({ children }: { children: ReactNode }) {
  return (
    <>
      <div className="flex min-h-full flex-col md:hidden">{children}</div>
      <div className="hidden min-h-dvh flex-col items-center justify-center bg-Background px-8 text-center md:flex">
        <p className="text-sm font-medium text-primary">Mobile only</p>
        <h1 className="mt-2 text-2xl font-bold text-Text">
          Switch to your phone
        </h1>
        <p className="mt-2 max-w-sm text-sm text-muted">
          Room Ledger is built for a mobile screen. Open this page on your
          phone, or make this window narrower, to continue.
        </p>
      </div>
    </>
  );
}
