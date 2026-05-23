import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-border py-8">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 text-sm text-muted-foreground md:flex-row">
        <div>© {new Date().getFullYear()} WillHired. All rights reserved.</div>

        <div className="flex items-center gap-6">
          <Link href="#features" className="transition hover:text-foreground">
            Features
          </Link>

          <Link
            href="#how-it-works"
            className="transition hover:text-foreground"
          >
            How it works
          </Link>

          <Link href="/auth" className="transition hover:text-foreground">
            Get started
          </Link>
        </div>
      </div>
    </footer>
  );
}
