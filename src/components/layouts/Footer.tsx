import Link from "next/link";

export function Footer() {
  return (
    <footer className="mt-20 border-t border-white/10 pt-10 text-slate-400">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-6 sm:flex-row sm:items-center sm:justify-between lg:px-8">
        <div>
          <p className="text-sm text-slate-300">
            RGIE AI Platform
          </p>

          <p className="mt-1 text-xs text-slate-500">
            Premium compliance and technical assistant
            for electrical engineering teams.
          </p>

          <p className="mt-3 text-xs text-slate-500">
            Developed By{" "}
            <a
              href="https://www.mzrsoftware.com"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-cyan-400 transition hover:text-cyan-300"
            >
              MZR Software
            </a>
          </p>
        </div>

        <div className="flex flex-wrap gap-4 text-sm text-slate-400">
          <Link
            href="/privacy"
            className="transition hover:text-white"
          >
            Privacy
          </Link>

          <Link
            href="/terms"
            className="transition hover:text-white"
          >
            Terms
          </Link>

          <Link
            href="/contact"
            className="transition hover:text-white"
          >
            Contact
          </Link>
        </div>
      </div>
    </footer>
  );
}