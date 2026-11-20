"use client";

import { motion } from "framer-motion";
import { Award, BriefcaseBusiness, Check, Download, ExternalLink, MapPin, CalendarDays, Workflow } from "lucide-react";
import { Reveal } from "@/components/Reveal";

const workflowSteps = [
  { label: "Developer", name: "Code & commit" },
  { label: "Git", name: "Version control" },
  { label: "GitHub Actions", name: "Automated workflows" },
  { label: "Docker", name: "Containerization" },
  { label: "Deployment", name: "Release & monitor" },
];

export default function Experience({ experience }) {
  const certificate = experience.certificate;

  return (
    <section id="experience" className="mt-14">
      <Reveal className="glass relative overflow-hidden rounded-[28px] p-5 sm:p-7 lg:p-9">
        {/* ambient glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-cyan-400/10 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-32 -left-24 h-72 w-72 rounded-full bg-sky-500/10 blur-3xl"
        />

        <div className="relative grid gap-8 lg:grid-cols-[1.55fr_0.95fr] lg:items-start">
          {/* LEFT: role, tech, points */}
          <div>
            <div className="mb-5 flex items-center gap-3">
              <span className="h-px w-8 bg-gradient-to-r from-cyan-300/80 to-transparent" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.28em] text-cyan-200/80">
                Experience
              </span>
            </div>

            <div className="flex items-start gap-4">
              <div className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl border border-cyan-300/30 bg-gradient-to-br from-cyan-300/20 to-cyan-300/5 text-cyan-200 shadow-[0_0_30px_rgba(57,213,255,0.18)]">
                <BriefcaseBusiness size={24} aria-hidden="true" />
              </div>
              <div>
                <h2 className="bg-gradient-to-r from-white via-white to-cyan-100 bg-clip-text text-2xl font-semibold text-transparent sm:text-[2rem] sm:leading-tight">
                  {experience.role}
                </h2>
                <p className="mt-1.5 text-lg font-medium text-cyan-200">{experience.company}</p>
              </div>
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-2.5 text-sm text-zinc-300">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5">
                <MapPin size={14} className="text-cyan-200" aria-hidden="true" />
                {experience.location}
              </span>
              <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5">
                <CalendarDays size={14} className="text-cyan-200" aria-hidden="true" />
                {experience.period}
              </span>
            </div>

            <div className="my-7 h-px w-full bg-gradient-to-r from-white/15 via-white/10 to-transparent" />

            <div className="flex flex-wrap gap-2">
              {experience.tech.map((item) => (
                <motion.span
                  key={item}
                  initial={{ opacity: 0, y: 8 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  whileHover={{ y: -2 }}
                  transition={{ duration: 0.28, ease: "easeOut" }}
                  className="cursor-default rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium tracking-wide text-zinc-200 transition-colors hover:border-cyan-300/40 hover:bg-cyan-300/10 hover:text-cyan-100"
                >
                  {item}
                </motion.span>
              ))}
            </div>

            <ol className="relative mt-9 space-y-4">
              <div className="absolute bottom-6 left-[27px] top-6 hidden w-px bg-gradient-to-b from-cyan-300/40 via-cyan-300/10 to-transparent sm:block" />
              {experience.points.map((point, index) => (
                <motion.li
                  key={point}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ delay: index * 0.06, duration: 0.4, ease: "easeOut" }}
                  className="group relative grid grid-cols-[auto_1fr] gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-cyan-300/30 hover:bg-white/[0.06] sm:p-5"
                >
                  <div className="relative z-10 grid h-9 w-9 place-items-center rounded-full border border-cyan-300/40 bg-gradient-to-br from-cyan-300/25 to-cyan-300/5 text-[11px] font-semibold text-cyan-100 transition-shadow duration-300 group-hover:shadow-[0_0_18px_rgba(57,213,255,0.45)]">
                    {String(index + 1).padStart(2, "0")}
                  </div>
                  <p className="text-[15px] leading-7 text-zinc-300 sm:text-base">{point}</p>
                </motion.li>
              ))}
            </ol>
          </div>

          {/* RIGHT: workflow, completed, certificate */}
          <aside className="rounded-2xl border border-white/10 bg-black/25 p-5 backdrop-blur-sm sm:p-6 lg:sticky lg:top-24">
            <div className="flex items-center gap-3 text-cyan-200">
              <Workflow size={18} aria-hidden="true" />
              <span className="text-xs font-semibold uppercase tracking-[0.22em]">Workflow</span>
            </div>

            <div className="relative mt-6 pl-5">
              <div className="absolute bottom-2 left-[7px] top-2 w-px bg-gradient-to-b from-cyan-300/60 via-cyan-300/20 to-transparent" />
              {workflowSteps.map((step, index) => (
                <motion.div
                  key={step.label}
                  initial={{ opacity: 0, x: 12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, duration: 0.35, ease: "easeOut" }}
                  className="relative mb-4 pl-7 last:mb-0"
                >
                  <span className="absolute left-0 top-[6px] h-3.5 w-3.5 rounded-full border border-cyan-300/70 bg-cyan-300/25 shadow-[0_0_16px_rgba(57,213,255,0.55)]" />
                  <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-zinc-500">{step.label}</p>
                  <p className="mt-1 text-sm font-medium text-zinc-200">{step.name}</p>
                </motion.div>
              ))}
            </div>

            <div className="mt-8 rounded-xl border border-cyan-300/20 bg-gradient-to-br from-cyan-300/10 to-transparent p-4">
              <div className="flex items-center gap-2 text-sm text-zinc-200">
                <span className="grid h-5 w-5 place-items-center rounded-full bg-cyan-300/20">
                  <Check className="text-cyan-200" size={12} aria-hidden="true" />
                </span>
                <span className="font-medium">Completed</span>
              </div>
              <p className="mt-3 text-sm leading-6 text-zinc-400">
                Supported CI/CD automation, Docker-based deployments, SonarQube-driven code quality improvements, and collaborative troubleshooting across development workflows.
              </p>
            </div>

            {certificate && (
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, ease: "easeOut" }}
                className="mt-4 rounded-xl border border-white/10 bg-white/[0.04] p-4"
              >
                <div className="flex items-center gap-2.5">
                  <span className="grid h-8 w-8 place-items-center rounded-lg border border-cyan-300/30 bg-cyan-300/10">
                    <Award className="text-cyan-200" size={16} aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-sm font-medium text-zinc-100">{certificate.title}</p>
                    <p className="text-xs text-zinc-500">{certificate.issuer}</p>
                  </div>
                </div>

                {certificate.preview && (
                  <a
                    href={certificate.file}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Open ${certificate.title}`}
                    className="group relative mt-4 block aspect-[4/3] overflow-hidden rounded-lg border border-white/10 bg-black/30"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={certificate.preview}
                      alt={certificate.title}
                      loading="lazy"
                      className="absolute inset-0 h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.05]"
                    />
                    <div className="absolute inset-0 flex items-end bg-gradient-to-t from-black/70 via-black/0 to-transparent p-3 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-white">
                        <ExternalLink size={13} aria-hidden="true" />
                        Open certificate
                      </span>
                    </div>
                  </a>
                )}

                <div className="mt-4 flex flex-wrap gap-2">
                  <a
                    href={certificate.file}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-cyan-300/30 bg-cyan-300/10 px-4 py-2 text-xs font-medium text-cyan-100 transition hover:-translate-y-0.5 hover:bg-cyan-300/20 hover:shadow-[0_0_20px_rgba(57,213,255,0.25)]"
                  >
                    <ExternalLink size={14} aria-hidden="true" />
                    View
                  </a>
                  <a
                    href={certificate.file}
                    download
                    className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-medium text-zinc-200 transition hover:-translate-y-0.5 hover:bg-white/10"
                  >
                    <Download size={14} aria-hidden="true" />
                    Download
                  </a>
                </div>
              </motion.div>
            )}
          </aside>
        </div>
      </Reveal>
    </section>
  );
}