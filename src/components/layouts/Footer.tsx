import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-[#f7f9fc] px-6 py-6 lg:px-8">
      <div className="mx-auto flex max-w-[1440px] flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-semibold text-slate-800">
            RGIE AI Platform
          </p>

          <p className="mt-1 text-xs text-slate-500">
            Premium compliance and technical assistant
            for electrical engineering teams.
          </p>

          <p className="mt-3 text-xs text-slate-400">
            Developed By{" "}
            <a
              href="https://www.mzrsoftware.com"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-blue-600 transition hover:text-blue-500"
            >
              MZR Software
            </a>
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-5 text-sm text-slate-500">
          <Link
            href="/privacy"
            className="transition hover:text-slate-900"
          >
            Privacy
          </Link>

          <Link
            href="/terms"
            className="transition hover:text-slate-900"
          >
            Terms
          </Link>

          <Link
            href="/contact"
            className="transition hover:text-slate-900"
          >
            Contact
          </Link>
        </div>
      </div>
    </footer>
  );
}