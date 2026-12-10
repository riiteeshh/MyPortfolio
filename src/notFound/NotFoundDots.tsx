"use client";

import Link from "next/link";

import { useScatterDots } from "./useScatterDots";

const WAYS_BACK = [
  { label: "Home", href: "/" },
  { label: "Projects", href: "/projects" },
  { label: "My Path", href: "/#path" },
  { label: "Contact", href: "/#contact" },
];

export function NotFoundDots(): React.JSX.Element {
  const canvasRef = useScatterDots();

  return (
    <section className="relative isolate h-[calc(100svh-4rem)] min-h-[30rem] overflow-hidden">
      <canvas ref={canvasRef} aria-hidden className="absolute inset-0 size-full touch-pan-y" />
      <div className="pointer-events-none absolute inset-x-0 bottom-[12%] px-6 text-center">
        <h1 className="text-2xl font-semibold tracking-tight md:text-3xl">
          <span className="sr-only">404: </span>This page isn&apos;t in the graph.
        </h1>
        <p className="mt-2 text-muted-foreground">Run your cursor through it, then pick a way back.</p>
        <nav aria-label="Ways back" className="pointer-events-auto mt-6 flex flex-wrap justify-center gap-3 text-sm">
          {WAYS_BACK.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-md border border-border bg-background/70 px-3 py-1.5 backdrop-blur transition-colors hover:border-brand hover:text-brand"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </section>
  );
}
