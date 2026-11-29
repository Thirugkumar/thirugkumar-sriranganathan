import { Container } from "@/components/ui/container";
import { ButtonLink } from "@/components/ui/button";

export default function NotFound() {
  return (
    <Container className="flex flex-col items-start py-32">
      <p className="font-mono text-sm text-accent">404</p>
      <h1 className="mt-2 text-4xl font-semibold tracking-tight">This page doesn&apos;t exist.</h1>
      <ButtonLink href="/" className="mt-8">
        Back home
      </ButtonLink>
    </Container>
  );
}
