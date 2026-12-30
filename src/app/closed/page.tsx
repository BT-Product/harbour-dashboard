import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Harbour has closed",
  description: "Harbour was a pilot of a client-facing real estate transaction dashboard. It has been closed.",
};

/**
 * What every URL serves now that Harbour is closed (see src/proxy.ts).
 *
 * Deliberately static: it must render with the database gone, so it imports
 * nothing that touches Supabase. It names no client and promises nothing.
 */
export default function ClosedPage() {
  return (
    <main className="flex flex-1 items-center justify-center px-6 py-16">
      <div className="max-w-lg space-y-5">
        <p className="text-sm font-medium tracking-wide text-muted-foreground uppercase">Harbour</p>
        <h1 className="font-heading text-3xl font-semibold tracking-tight text-balance">
          This pilot has closed
        </h1>
        <p className="text-muted-foreground">
          Harbour was a client-facing dashboard for home buyers and sellers, built and run as a
          small discovery pilot in late 2026. It has been shut down, and client accounts are no
          longer active.
        </p>
        <p className="text-muted-foreground">
          The code, the product reasoning, and a retrospective on why it closed are on{" "}
          <a
            href="https://github.com/BT-Product/harbour-dashboard"
            className="font-medium text-foreground underline underline-offset-4"
          >
            GitHub
          </a>
          .
        </p>
      </div>
    </main>
  );
}
