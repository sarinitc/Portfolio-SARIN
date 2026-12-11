import { Container } from "@/components/layout/container";

export default function Loading() {
  return (
    <div className="py-20 sm:py-24" role="status" aria-busy="true">
      <Container>
        <span className="sr-only">Loading</span>
        <div className="grid animate-pulse gap-6" aria-hidden="true">
          <div className="bg-muted h-6 w-40 rounded-full" />
          <div className="bg-muted h-16 w-full max-w-2xl rounded-2xl" />
          <div className="bg-muted h-5 w-full max-w-xl rounded-full" />
          <div className="bg-muted h-5 w-full max-w-lg rounded-full" />
        </div>
      </Container>
    </div>
  );
}
