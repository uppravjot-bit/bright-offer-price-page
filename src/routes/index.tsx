import { createFileRoute, redirect } from "@tanstack/react-router";

// The site lives as static HTML in public/ (home.html, pricing.html).
export const Route = createFileRoute("/")({
  beforeLoad: () => {
    throw redirect({ href: "/home.html" });
  },
});
