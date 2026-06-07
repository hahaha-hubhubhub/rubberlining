import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <section className="flex min-h-[60vh] items-center justify-center px-4">
      <div className="text-center">
        <h1 className="text-6xl font-bold text-primary">404</h1>
        <p className="mt-4 text-lg text-muted">Page not found</p>
        <Button asChild className="mt-8" variant="cta">
          <Link href="/">Back to Home</Link>
        </Button>
      </div>
    </section>
  );
}
