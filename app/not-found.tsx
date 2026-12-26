import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <Container className="section">
      <h1 className="text-title">This page does not exist</h1>
      <p className="mt-5 max-w-xl text-lead text-muted">The link may be old, or the page may not be ready yet.</p>
      <ButtonLink href="/" size="lg" className="mt-8">Back to home</ButtonLink>
    </Container>
  );
}
