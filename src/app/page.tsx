import BlurFade from "@/components/magicui/blur-fade";
import BlurFadeText from "@/components/magicui/blur-fade-text";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { DATA } from "@/data/resume";
import Link from "next/link";
import ContactSection from "@/components/section/contact-section";
import HackathonsSection from "@/components/section/hackathons-section";
import ProjectsSection from "@/components/section/projects-section";
import WorkSection from "@/components/section/work-section";
import { ArrowUpRight } from "lucide-react";

const BLUR_FADE_DELAY = 0.04;

const mailto = (subject: string) =>
  `mailto:${DATA.contact.business}?subject=${encodeURIComponent(subject)}`;

export default function Page() {
  return (
    <main className="min-h-dvh flex flex-col gap-14 relative">
      {/* 5 seconds: who I am and why it matters to you */}
      <section id="hero">
        <div className="mx-auto w-full max-w-2xl space-y-6">
          <div className="gap-2 gap-y-6 flex flex-col md:flex-row justify-between">
            <div className="gap-3 flex flex-col order-2 md:order-1">
              <h1>
                <BlurFadeText
                  delay={BLUR_FADE_DELAY}
                  className="text-5xl leading-none sm:text-6xl"
                  yOffset={8}
                  text={DATA.name}
                />
              </h1>
              <BlurFade delay={BLUR_FADE_DELAY * 2}>
                <p className="text-sm text-muted-foreground">
                  {DATA.legalName} · {DATA.location}
                </p>
              </BlurFade>
              <BlurFade delay={BLUR_FADE_DELAY * 3}>
                <p className="max-w-[600px] text-lg font-medium text-brand md:text-xl text-pretty">
                  {DATA.description}
                </p>
              </BlurFade>
              <BlurFade delay={BLUR_FADE_DELAY * 4}>
                <p className="max-w-[600px] text-muted-foreground md:text-lg text-pretty">
                  {DATA.role}
                </p>
              </BlurFade>
            </div>
            <BlurFade delay={BLUR_FADE_DELAY} className="order-1 md:order-2">
              <Avatar className="size-28 md:size-36 border rounded-full shadow-lg ring-4 ring-muted">
                <AvatarImage alt={DATA.name} src={DATA.avatarUrl} className="object-cover" />
                <AvatarFallback>{DATA.initials}</AvatarFallback>
              </Avatar>
            </BlurFade>
          </div>
          <BlurFade delay={BLUR_FADE_DELAY * 5}>
            <div className="flex flex-wrap gap-3">
              <a
                href="#help"
                className="rounded-lg bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground hover:opacity-90 transition-opacity"
              >
                Work with me
              </a>
              <a
                href="#projects"
                className="rounded-lg border border-border px-5 py-2.5 text-sm font-medium hover:bg-muted transition-colors"
              >
                See my work
              </a>
            </div>
          </BlurFade>
        </div>
      </section>

      {/* 10 seconds: specialty */}
      <section id="focus">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          {DATA.focus.map((item, id) => (
            <BlurFade key={item.title} delay={BLUR_FADE_DELAY * 6 + id * 0.05}>
              <div className="h-full rounded-xl border border-border bg-card p-4">
                <h3 className="font-semibold">{item.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{item.text}</p>
              </div>
            </BlurFade>
          ))}
        </div>
      </section>

      {/* 30 seconds: proof */}
      <section id="work">
        <div className="flex min-h-0 flex-col gap-y-6">
          <BlurFade delay={BLUR_FADE_DELAY * 7}>
            <h2 className="text-3xl">Experience</h2>
          </BlurFade>
          <BlurFade delay={BLUR_FADE_DELAY * 8}>
            <WorkSection />
          </BlurFade>
        </div>
      </section>
      <section id="projects">
        <BlurFade delay={BLUR_FADE_DELAY * 9}>
          <ProjectsSection />
        </BlurFade>
      </section>
      <section id="hackathons">
        <BlurFade delay={BLUR_FADE_DELAY * 10}>
          <HackathonsSection />
        </BlurFade>
      </section>
      <section id="research">
        <div className="flex min-h-0 flex-col gap-y-6">
          <BlurFade delay={BLUR_FADE_DELAY * 11}>
            <h2 className="text-3xl">Research</h2>
          </BlurFade>
          <div className="flex flex-col gap-6">
            {DATA.research.map((paper, index) => (
              <BlurFade key={paper.title} delay={BLUR_FADE_DELAY * 12 + index * 0.05}>
                <div className="flex flex-col gap-1">
                  {paper.href ? (
                    <Link
                      href={paper.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold leading-snug hover:underline underline-offset-4"
                    >
                      {paper.title}
                      <ArrowUpRight className="ml-1 inline h-3.5 w-3.5 text-muted-foreground" aria-hidden />
                    </Link>
                  ) : (
                    <span className="font-semibold leading-snug">{paper.title}</span>
                  )}
                  <span className="text-sm text-muted-foreground">{paper.note}</span>
                </div>
              </BlurFade>
            ))}
            {DATA.education.map((education) => (
              <BlurFade key={education.school} delay={BLUR_FADE_DELAY * 13}>
                <div className="flex items-center justify-between gap-3 text-sm">
                  <span>
                    <span className="font-semibold">{education.school}</span>
                    <span className="text-muted-foreground"> · {education.degree}</span>
                  </span>
                  <span className="text-xs tabular-nums text-muted-foreground">{education.end}</span>
                </div>
              </BlurFade>
            ))}
          </div>
        </div>
      </section>

      {/* 1 minute: what you can come to me for */}
      <section id="help">
        <div className="flex min-h-0 flex-col gap-y-6">
          <BlurFade delay={BLUR_FADE_DELAY * 14}>
            <h2 className="text-3xl">How I can help</h2>
          </BlurFade>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            {DATA.help.map((item, id) => (
              <BlurFade key={item.who} delay={BLUR_FADE_DELAY * 15 + id * 0.05} className="h-full">
                <div className="flex h-full flex-col gap-3 rounded-xl border border-border bg-card p-4">
                  <h3 className="font-semibold leading-snug">{item.who}</h3>
                  <p className="flex-1 text-sm text-muted-foreground">{item.what}</p>
                  <a
                    href={mailto(item.subject)}
                    className="w-fit rounded-lg bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground hover:opacity-90 transition-opacity"
                  >
                    {item.cta}
                  </a>
                </div>
              </BlurFade>
            ))}
          </div>
        </div>
      </section>

      <section id="contact">
        <BlurFade delay={BLUR_FADE_DELAY * 16}>
          <ContactSection />
        </BlurFade>
      </section>
    </main>
  );
}
