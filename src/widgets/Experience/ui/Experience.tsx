"use client";

import type { Job, JobRole, Project } from "@/shared/content";
import { cn } from "@/shared/lib/cn";
import { Chip } from "@/shared/ui/Chip";
import { EASE_OUT, SectionHeading, SpotlightCard } from "@/shared/ui/motion";
import { ArrowUpRight, ChevronDown, TrendingUp } from "lucide-react";
import { AnimatePresence, motion, useScroll, useSpring } from "motion/react";
import Link from "next/link";
import { FC, Fragment, useRef, useState } from "react";

interface ExperienceProps {
  jobs: Job[];
  projects: Pick<Project, "slug" | "name">[];
  labels: {
    eyebrow: string;
    title: string;
    current: string;
    responsibilities: string;
    showMore: string;
    showLess: string;
    projects: string;
    tools: string;
    promotion: string;
    careerGrowth: string;
  };
}

export const Experience: FC<ExperienceProps> = ({ jobs, projects, labels }) => {
  const listRef = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: listRef, offset: ["start 70%", "end 60%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 90, damping: 25 });
  const projectName = (slug: string) => projects.find((p) => p.slug === slug)?.name ?? slug;

  return (
    <section id="experience" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <SectionHeading index="02" eyebrow={labels.eyebrow} title={labels.title} />

        <ol ref={listRef} className="relative space-y-6 md:space-y-8">
          {/* track + animated fill */}
          <span aria-hidden className="absolute top-2 bottom-2 left-[7px] w-px bg-border md:left-[calc(12rem+7px)]" />
          <motion.span
            aria-hidden
            style={{ scaleY: progress }}
            className="absolute top-2 bottom-2 left-[7px] w-px origin-top bg-gradient-to-b from-brand via-brand-2 to-brand-3 md:left-[calc(12rem+7px)]"
          />

          {jobs.map((job) => (
            <JobItem key={job.id} job={job} labels={labels} projectName={projectName} />
          ))}
        </ol>
      </div>
    </section>
  );
};

interface JobItemProps {
  job: Job;
  labels: ExperienceProps["labels"];
  projectName: (slug: string) => string;
}

const JobItem: FC<JobItemProps> = ({ job, labels, projectName }) => {
  return (
    <motion.li
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.8, ease: EASE_OUT }}
      className="relative grid gap-3 pl-8 md:grid-cols-[12rem_1fr] md:gap-0 md:pl-0"
    >
      {/* period column */}
      <div className="md:pt-6 md:pr-10 md:text-right">
        <p className="font-mono text-xs text-muted-foreground">{job.period}</p>
        {job.duration && <p className="mt-1 font-mono text-[11px] text-muted-foreground/70">{job.duration}</p>}
      </div>

      {/* timeline node */}
      <span className="absolute top-0.5 left-0 flex size-[15px] items-center justify-center md:top-[1.6rem] md:left-[12rem]">
        {job.current && <span className="absolute size-full animate-pulse-ring rounded-full bg-brand" />}
        <span
          className={cn(
            "relative size-[15px] rounded-full border-2 bg-background",
            job.current ? "border-brand" : "border-muted-foreground/40"
          )}
        />
      </span>

      <div className="md:pl-10">
        <SpotlightCard className="p-6 md:p-8">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="text-2xl font-semibold tracking-tight">
                  {job.url ? (
                    <a href={job.url} target="_blank" rel="noopener noreferrer" className="hover:text-brand">
                      {job.company}
                    </a>
                  ) : (
                    job.company
                  )}
                </h3>
                {job.current && (
                  <span className="rounded-full bg-brand/15 px-2.5 py-0.5 font-mono text-[10px] tracking-wider text-brand uppercase">
                    {labels.current}
                  </span>
                )}
              </div>
              <p className="mt-1 text-base font-medium text-foreground/80">{job.role}</p>
            </div>
            {job.badge && <Chip>{job.badge}</Chip>}
          </div>

          <p className="mt-4 max-w-3xl text-sm leading-relaxed text-pretty text-muted-foreground md:text-base">
            {job.summary}
          </p>

          {job.roles?.length ? (
            <CareerLadder roles={job.roles} labels={labels} projectName={projectName} />
          ) : (
            <RoleDetails
              projects={job.projects}
              tools={job.tools}
              responsibilities={job.responsibilities}
              note={job.note}
              labels={labels}
              projectName={projectName}
            />
          )}
        </SpotlightCard>
      </div>
    </motion.li>
  );
};

interface CareerLadderProps {
  roles: JobRole[];
  labels: ExperienceProps["labels"];
  projectName: (slug: string) => string;
}

/** Positions inside one company, newest first, joined by "promotion" steps. */
const CareerLadder: FC<CareerLadderProps> = ({ roles, labels, projectName }) => (
  <div className="mt-8">
    <p className="mb-4 flex items-center gap-2 font-mono text-[10px] tracking-[0.2em] text-muted-foreground uppercase">
      <TrendingUp className="size-3.5 text-brand" />
      {labels.careerGrowth}
    </p>

    <div className="relative">
      {roles.map((role, i) => {
        const isLast = i === roles.length - 1;
        const level = String(roles.length - i).padStart(2, "0");
        return (
          <Fragment key={role.role + role.period}>
            <motion.div
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: 0.1 * i, ease: EASE_OUT }}
              className="relative pl-6 md:pl-8"
            >
              {/* rail down to the next (older) role */}
              {!isLast && (
                <span
                  aria-hidden
                  className="absolute top-4 -bottom-0 left-[7px] w-px bg-gradient-to-b from-brand to-brand/30"
                />
              )}
              {/* step node */}
              <span aria-hidden className="absolute top-5 left-0 flex size-[15px] items-center justify-center">
                {role.current && <span className="absolute size-full animate-pulse-ring rounded-full bg-brand" />}
                <span
                  className={cn(
                    "relative size-[15px] rounded-full border-2",
                    role.current ? "border-brand bg-brand" : "border-brand/50 bg-background"
                  )}
                />
              </span>

              <div
                className={cn(
                  "rounded-2xl border p-4 md:p-6",
                  role.current ? "border-brand/40 bg-brand/[0.05]" : "border-border bg-foreground/[0.02]"
                )}
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <p className={cn("font-semibold tracking-tight", role.current ? "text-xl" : "text-lg")}>
                      {role.role}
                    </p>
                    <p className="mt-1 font-mono text-xs text-muted-foreground">
                      {role.period}
                      {role.duration && <span className="text-muted-foreground/70"> · {role.duration}</span>}
                    </p>
                  </div>
                  <span
                    className={cn(
                      "font-mono text-[10px] tracking-[0.2em] uppercase",
                      role.current ? "text-brand" : "text-muted-foreground/70"
                    )}
                  >
                    Lvl {level}
                  </span>
                </div>

                <p className="mt-3 max-w-3xl text-sm leading-relaxed text-pretty text-muted-foreground">
                  {role.summary}
                </p>

                <RoleDetails
                  projects={role.projects}
                  tools={role.tools}
                  responsibilities={role.responsibilities}
                  labels={labels}
                  projectName={projectName}
                />
              </div>
            </motion.div>

            {/* promotion step between this role and the previous one */}
            {!isLast && (
              <div className="relative py-4 pl-6 md:pl-8">
                <span aria-hidden className="absolute inset-y-0 left-[7px] w-px bg-brand/30" />
                <span className="inline-flex items-center gap-1.5 rounded-full border border-brand/40 bg-brand/10 px-3 py-1 font-mono text-[10px] tracking-wider text-brand uppercase">
                  <TrendingUp className="size-3.5" />
                  {labels.promotion} · {role.period.split(" — ")[0]}
                </span>
              </div>
            )}
          </Fragment>
        );
      })}
    </div>
  </div>
);

interface RoleDetailsProps {
  projects: string[];
  tools: string[];
  responsibilities: string[];
  note?: string;
  labels: ExperienceProps["labels"];
  projectName: (slug: string) => string;
}

const RoleDetails: FC<RoleDetailsProps> = ({ projects, tools, responsibilities, note, labels, projectName }) => {
  const [open, setOpen] = useState(false);
  const hasDetails = responsibilities.length > 0;

  return (
    <>
      {projects.length > 0 && (
        <div className="mt-6">
          <p className="mb-2.5 font-mono text-[10px] tracking-[0.2em] text-muted-foreground uppercase">
            {labels.projects}
          </p>
          <div className="flex flex-wrap gap-2">
            {projects.map((slug) => (
              <Link
                key={slug}
                href={`/projects/${slug}`}
                className="group inline-flex items-center gap-1 rounded-full border border-brand/30 bg-brand/10 px-3 py-1.5 text-sm font-medium text-foreground transition-all hover:border-brand hover:bg-brand/20"
              >
                {projectName(slug)}
                <ArrowUpRight className="size-3.5 text-brand transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            ))}
          </div>
        </div>
      )}

      {tools.length > 0 && (
        <div className="mt-5 flex flex-wrap gap-1.5">
          {tools.map((tool) => (
            <Chip key={tool} className="text-[11px]">
              {tool}
            </Chip>
          ))}
        </div>
      )}

      {note && <p className="mt-5 text-xs text-muted-foreground italic">{note}</p>}

      {hasDetails && (
        <>
          <AnimatePresence initial={false}>
            {open && (
              <motion.div
                key="details"
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.45, ease: EASE_OUT }}
                className="overflow-hidden"
              >
                <p className="mt-6 mb-3 font-mono text-[10px] tracking-[0.2em] text-muted-foreground uppercase">
                  {labels.responsibilities}
                </p>
                <ul className="space-y-2">
                  {responsibilities.map((item, i) => (
                    <motion.li
                      key={item}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.05 * i }}
                      className="flex gap-3 text-sm leading-relaxed text-muted-foreground"
                    >
                      <span className="mt-2 size-1.5 shrink-0 rounded-full bg-brand" />
                      {item}
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            )}
          </AnimatePresence>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-brand transition-opacity hover:opacity-80"
          >
            {open ? labels.showLess : labels.showMore}
            <ChevronDown className={cn("size-4 transition-transform duration-300", open && "rotate-180")} />
          </button>
        </>
      )}
    </>
  );
};
