import Link from "next/link";
import { FlickeringGrid } from "@/components/magicui/flickering-grid";
import { DATA } from "@/data/resume";

export default function ContactSection() {
  return (
    <div className="border rounded-xl p-10 relative">
      <div className="absolute -top-4 border bg-primary z-10 rounded-xl px-4 py-1 left-1/2 -translate-x-1/2">
        <span className="text-background text-sm font-medium">Contact</span>
      </div>
      <div className="absolute inset-0 top-0 left-0 right-0 h-1/2 rounded-xl overflow-hidden">
        <FlickeringGrid
          className="h-full w-full"
          squareSize={2}
          gridGap={2}
          style={{
            maskImage: "linear-gradient(to bottom, black, transparent)",
            WebkitMaskImage: "linear-gradient(to bottom, black, transparent)",
          }}
        />
      </div>
      <div className="relative flex flex-col items-center gap-4 text-center">
        <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">
          Get in Touch
        </h2>
        <div className="grid w-full max-w-lg grid-cols-1 gap-3 text-left sm:grid-cols-2">
          <div className="rounded-xl border border-border bg-background p-4">
            <p className="text-xs font-medium uppercase tracking-wide text-primary">Business</p>
            <p className="mt-1 text-sm text-muted-foreground">Advising, research, Diagmind</p>
            <a
              href={`mailto:${DATA.contact.business}`}
              className="mt-2 block break-all text-sm font-medium hover:underline underline-offset-4"
            >
              {DATA.contact.business}
            </a>
          </div>
          <div className="rounded-xl border border-border bg-background p-4">
            <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">Personal</p>
            <p className="mt-1 text-sm text-muted-foreground">Everything else</p>
            <a
              href={`mailto:${DATA.contact.personal}`}
              className="mt-2 block break-all text-sm font-medium hover:underline underline-offset-4"
            >
              {DATA.contact.personal}
            </a>
          </div>
        </div>
        <div className="flex flex-wrap justify-center gap-4 text-sm">
          {Object.values(DATA.contact.social)
            .filter((social) => social.url.startsWith("http"))
            .map((social) => (
              <Link
                key={social.name}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-foreground hover:underline underline-offset-4"
              >
                {social.name}
              </Link>
            ))}
          <Link
            href="https://orcid.org/0009-0009-9760-8218"
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground hover:text-foreground hover:underline underline-offset-4"
          >
            ORCID
          </Link>
        </div>
      </div>
    </div>
  );
}

