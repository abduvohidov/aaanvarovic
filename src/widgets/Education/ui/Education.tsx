"use client";

import type { Content, Course } from "@/shared/content";
import { cn } from "@/shared/lib/cn";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/shared/ui/dialog";
import { SectionHeading, SpotlightCard, Stagger, StaggerItem } from "@/shared/ui/motion";
import { ArrowUpRight, Award, BookOpen, GraduationCap, Maximize2 } from "lucide-react";
import { FC, useState } from "react";

interface EducationProps {
  content: Pick<Content, "name" | "courses" | "certificates" | "education">;
  labels: {
    eyebrow: string;
    title: string;
    courses: string;
    certificates: string;
    baseEducation: string;
    open: string;
    noFile: string;
    openFile: string;
    holder: string;
  };
}

const isPdf = (file: string) => file.toLowerCase().endsWith(".pdf");

export const Education: FC<EducationProps> = ({ content, labels }) => {
  const [active, setActive] = useState<Course | null>(null);
  const hasCourses = content.courses.length > 0;

  return (
    <section id="education" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <SectionHeading index="05" eyebrow={labels.eyebrow} title={labels.title} />

        <div className={cn("grid gap-4", hasCourses && "lg:grid-cols-[1fr_1.4fr]")}>
          {/* courses + base education */}
          <Stagger className={cn("flex flex-col gap-4", !hasCourses && "order-last")} stagger={0.1}>
            {content.courses.map((course) => (
              <StaggerItem key={course.title + course.org}>
                <SpotlightCard className="p-6 md:p-7">
                  <div className="flex items-start justify-between gap-4">
                    <span className="grid size-11 place-items-center rounded-xl bg-brand/12 text-brand">
                      <BookOpen className="size-5" />
                    </span>
                    <span className="font-mono text-xs text-brand">{course.year}</span>
                  </div>
                  <p className="mt-6 font-mono text-[10px] tracking-[0.2em] text-muted-foreground uppercase">
                    {labels.courses}
                  </p>
                  <h3 className="mt-1.5 text-xl font-semibold tracking-tight">{course.title}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{course.org}</p>
                </SpotlightCard>
              </StaggerItem>
            ))}
            <StaggerItem>
              <SpotlightCard className="flex items-center gap-4 p-6 md:p-7">
                <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-foreground/5 text-muted-foreground">
                  <GraduationCap className="size-5" />
                </span>
                <div>
                  <p className="font-mono text-[10px] tracking-[0.2em] text-muted-foreground uppercase">
                    {labels.baseEducation}
                  </p>
                  <p className="mt-1 font-medium">{content.education}</p>
                </div>
              </SpotlightCard>
            </StaggerItem>
          </Stagger>

          {/* certificates */}
          <div>
            <p className={cn("mb-3 flex items-center gap-2 font-mono text-[10px] tracking-[0.2em] text-muted-foreground uppercase", hasCourses && "lg:sr-only")}>
              <Award className="size-3.5" />
              {labels.certificates}
            </p>
            <Stagger className={cn("grid gap-4", hasCourses ? "sm:grid-cols-2" : "sm:grid-cols-3")} stagger={0.08}>
              {content.certificates.map((cert) => (
                <StaggerItem key={cert.title + cert.year} className="h-full">
                  <button
                    type="button"
                    onClick={() => setActive(cert)}
                    aria-label={`${labels.open}: ${cert.title}`}
                    className="group block h-full w-full rounded-2xl text-left focus-visible:ring-2 focus-visible:ring-brand focus-visible:outline-none"
                  >
                    <SpotlightCard className="flex h-full min-h-40 flex-col justify-between p-5 transition-transform duration-500 group-hover:-translate-y-1 md:p-6">
                      <div className="flex items-start justify-between gap-3">
                        <span className="grid size-10 place-items-center rounded-xl bg-gradient-to-br from-brand/20 to-brand-2/20 text-brand">
                          <Award className="size-5" />
                        </span>
                        <span className="inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-xs text-muted-foreground transition-colors group-hover:border-brand/50 group-hover:text-foreground">
                          {labels.open}
                          <Maximize2 className="size-3" />
                        </span>
                      </div>
                      <div className="mt-6">
                        <p className="text-lg font-semibold tracking-tight">{cert.title}</p>
                        <p className="mt-1 flex items-baseline justify-between gap-3 text-sm text-muted-foreground">
                          <span>{cert.org}</span>
                          <span className="font-mono text-xs">{cert.year}</span>
                        </p>
                      </div>
                    </SpotlightCard>
                  </button>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </div>
      </div>

      <Dialog open={active !== null} onOpenChange={(open) => !open && setActive(null)}>
        <DialogContent className="max-h-[90vh] overflow-y-auto border-border/60 bg-background/95 p-0 backdrop-blur sm:max-w-2xl">
          {active && <CertificateView cert={active} name={content.name} labels={labels} />}
        </DialogContent>
      </Dialog>
    </section>
  );
};

interface CertificateViewProps {
  cert: Course;
  name: string;
  labels: EducationProps["labels"];
}

const CertificateView: FC<CertificateViewProps> = ({ cert, name, labels }) => (
  <div>
    <div className="border-b p-5 pr-12 md:p-6 md:pr-14">
      <DialogTitle className="text-xl font-semibold tracking-tight">{cert.title}</DialogTitle>
      <DialogDescription className="mt-1 text-sm text-muted-foreground">
        {cert.org} · {cert.year}
      </DialogDescription>
    </div>

    <div className="p-5 md:p-6">
      {cert.file ? (
        <>
          {isPdf(cert.file) ? (
            <iframe src={cert.file} title={cert.title} className="h-[60vh] w-full rounded-xl border bg-white" />
          ) : (
            // eslint-disable-next-line @next/next/no-img-element -- arbitrary-size scans from /public
            <img src={cert.file} alt={cert.title} className="w-full rounded-xl border" />
          )}
          <a
            href={cert.file}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-brand hover:opacity-80"
          >
            {labels.openFile}
            <ArrowUpRight className="size-4" />
          </a>
        </>
      ) : (
        <>
          <CertificateCard cert={cert} name={name} holder={labels.holder} />
          <p className="mt-4 text-center text-xs text-muted-foreground">{labels.noFile}</p>
        </>
      )}
    </div>
  </div>
);

/** Styled summary shown until a scan of the certificate is added. */
const CertificateCard: FC<{ cert: Course; name: string; holder: string }> = ({ cert, name, holder }) => (
  <div className="relative overflow-hidden rounded-2xl border bg-gradient-to-br from-brand/10 via-background to-brand-2/10 p-6 text-center md:p-10">
    <div aria-hidden className="pointer-events-none absolute inset-3 rounded-xl border border-dashed border-brand/25" />
    <div aria-hidden className="pointer-events-none absolute -top-16 -right-16 size-48 rounded-full bg-brand/20 blur-3xl" />
    <span className="relative mx-auto grid size-14 place-items-center rounded-full bg-brand/15 text-brand">
      <Award className="size-7" />
    </span>
    <p className="relative mt-5 font-mono text-[10px] tracking-[0.3em] text-muted-foreground uppercase">{cert.org}</p>
    <p className={cn("relative mt-3 font-semibold tracking-tight", cert.title.length > 18 ? "text-2xl" : "text-3xl md:text-4xl")}>
      {cert.title}
    </p>
    <p className="relative mt-6 text-xs text-muted-foreground">{holder}</p>
    <p className="relative mt-1 text-base font-medium">{name}</p>
    <p className="relative mt-6 font-mono text-xs text-brand">{cert.year}</p>
  </div>
);
