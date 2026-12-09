"use client";

import { useEffect } from "react";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Global application error:", error);
  }, [error]);

  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col items-center justify-center gap-4 p-6 text-center">
        <h1 className="text-3xl font-bold">Something went wrong!</h1>

        <p className="text-muted-foreground">
          An unexpected error occurred. Please try again.
        </p>

        <button
          onClick={() => reset()}
          className="rounded-md bg-black px-5 py-2 text-white"
        >
          Try again
        </button>
      </body>
    </html>
  );
}
