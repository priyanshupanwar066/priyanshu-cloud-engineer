
import {
  Award,
  BriefcaseBusiness,
  Boxes,
  Cloud,
  Code2,
  Download,
  ExternalLink,
  GraduationCap,
  Mail,
  Phone,
  Activity,
  GitBranch,
  Network,
  Database,
  Terminal,
  UserRound,
  Workflow,
} from "lucide-react";

import SectionHeader from "@/components/SectionHeader";
import { PageMotion, Reveal } from "@/components/Reveal";
import { profile, skillGroups } from "@/lib/profile";

export const metadata = {
  title: "Resume",
};

const iconMap = {
  "Cloud & Infrastructure": Cloud,
  "Containers & Orchestration": Boxes,
  "CI/CD & GitOps": GitBranch,
  "Monitoring & Observability": Activity,
  "Infrastructure as Code": Workflow,
  "Linux & Scripting": Terminal,
  "Networking & Security": Network,
  Databases: Database,
  "Web Development": Code2,
};

const experience = [
  {
    role: "DevOps Engineer Intern",
    company: "Wyreflow Technologies",
    period: "Jun 2026 – Sep 2026",
    location: "Remote",
    achievements: [
      "Built and maintained GitHub Actions CI/CD pipelines to automate Docker image builds and application deployments, reducing deployment time from approximately 20 minutes to 5 minutes.",
      "Containerized MERN applications using Docker and Docker Compose, standardizing environments and resolving container, networking, and configuration issues.",
      "Integrated SonarQube code-quality analysis into CI/CD workflows and resolved 30+ code smells, bugs, and vulnerabilities across 3 repositories.",
    ],
  },
];

const featuredProjects = [
  {
    title: "AegisOps",
    subtitle: "Kubernetes Incident Intelligence & Observability",
    category: "Monitoring & Observability",
    stack: [
      "Kubernetes",
      "Prometheus",
      "Grafana",
      "Loki",
      "Grafana Alloy",
      "Blackbox Exporter",
      "Docker",
    ],
    description:
      "Built a Kubernetes observability environment to monitor application health, pod restarts, and resource utilization. Configured Blackbox Exporter, Grafana dashboards, and alerts; simulated pod failures and analyzed Kubernetes events and logs for troubleshooting.",
  },
  {
    title: "EstateHub",
    subtitle: "Cloud-Native MERN Deployment on AWS EKS",
    category: "Cloud-Native DevOps",
    stack: [
      "AWS EKS",
      "Kubernetes",
      "Docker",
      "Helm",
      "GitHub Actions",
      "Docker Hub",
      "AWS IAM/OIDC",
    ],
    description:
      "Deployed a containerized MERN application on AWS EKS using Kubernetes and Helm, with AWS Load Balancer, health probes, and autoscaling. Automated Docker image builds, Docker Hub publishing, and Helm deployments using GitHub Actions with AWS IAM OIDC.",
  },
  {
    title: "TalkTime",
    subtitle: "Real-Time Chat Platform with GitOps on AWS EKS",
    category: "Cloud-Native & GitOps",
    stack: [
      "AWS EKS",
      "Kubernetes",
      "Docker",
      "Helm",
      "GitHub Actions",
      "Argo CD",
      "Redis",
      "S3",
    ],
    description:
      "Deployed a real-time MERN/Socket.IO chat application on AWS EKS using Docker, Kubernetes, Helm, and AWS Application Load Balancer. Implemented CI/CD with GitHub Actions and GitOps using Argo CD, integrating Redis for messaging and S3 for file storage.",
  },
  {
    title: "Terraform AWS Infrastructure Automation",
    subtitle: "Infrastructure as Code",
    category: "Cloud Infrastructure",
    stack: [
      "Terraform",
      "AWS",
      "Docker",
      "Kubernetes",
      "Linux",
    ],
    description:
      "Developed reusable Terraform configurations to provision AWS infrastructure, replacing manual console setup with repeatable, version-controlled deployments. Automated container deployments and standardized environments with Linux scripts and Kubernetes manifests.",
  },
];

const certifications = [
  {
    title: "AWS Certified Solutions Architect – Associate",
    issuer: "Amazon Web Services",
    period: "Oct 2026 – Oct 2029",
    type: "Certification",
  },
  {
    title: "AWS Certified Cloud Practitioner",
    issuer: "Amazon Web Services",
    period: "Apr 2026 – Apr 2029",
    type: "Certification",
  },
  {
    title: "Kubernetes For Developers (CKAD Exam Prep)",
    issuer: "Pearson / Coursera",
    period: "Exam Preparation",
    type: "Course",
  },
  {
    title: "Docker for Beginners with Hands-on Labs",
    issuer: "KodeKloud / Coursera",
    period: "Course",
    type: "Course",
  },
  {
    title: "Networks and Network Security",
    issuer: "Google / Coursera",
    period: "Course",
    type: "Course",
  },
  {
    title: "SQL for Data Science",
    issuer: "UC Davis / Coursera",
    period: "Course",
    type: "Course",
  },
];

const education = [
  {
    degree: "Master of Computer Applications (MCA)",
    institution: "Bennett University",
    location: "Greater Noida, Uttar Pradesh",
    period: "2025 – 2027",
    status: "Pursuing",
  },
  {
    degree: "Bachelor of Computer Applications (BCA)",
    institution: "Maa Shakumbhari University",
    location: "Saharanpur, Uttar Pradesh",
    period: "2022 – 2025",
    status: "Completed",
  },
];

export default function ResumePage() {
  const allSkills = skillGroups.flatMap((group) => group.skills);

  return (
    <PageMotion>
      <SectionHeader
        eyebrow="Resume"
        title="Cloud Engineer Resume & Professional Snapshot"
        description="Explore my professional experience, AWS cloud projects, DevOps expertise, certifications, and technical skills."
      />

      {/* PROFILE & RESUME PREVIEW */}

      <section className="mt-14 grid items-start gap-6 lg:grid-cols-[0.8fr_1.2fr]">

        {/* PROFILE CARD */}

        <Reveal className="glass h-fit rounded-lg p-6 sm:p-8">
          <div className="flex items-center gap-3 text-cyan-200">
            <UserRound size={24} />
            <p className="font-semibold">{profile.name}</p>
          </div>

          <h2 className="mt-5 text-3xl font-semibold text-white">
            {profile.role}
          </h2>

          <p className="mt-5 leading-8 text-zinc-300">
            AWS Cloud & DevOps Engineer with hands-on experience
            in cloud-native deployments, Kubernetes orchestration,
            CI/CD automation, Infrastructure as Code, and
            monitoring & observability. Experienced in deploying
            containerized MERN applications on AWS and building
            automated infrastructure workflows.
          </p>

          {/* CONTACT LINKS */}

          <div className="mt-7 grid gap-4 text-sm text-zinc-300">

            <a
              href={`mailto:${profile.email}`}
              className="flex items-center gap-3 transition hover:text-cyan-200"
            >
              <Mail size={17} />
              {profile.email}
            </a>

            <a
              href={`tel:${profile.phone.replace(/\s/g, "")}`}
              className="flex items-center gap-3 transition hover:text-cyan-200"
            >
              <Phone size={17} />
              {profile.phone}
            </a>

            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-3 transition hover:text-cyan-200"
            >
              <Code2 size={17} />
              GitHub
              <ExternalLink size={13} />
            </a>

            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-3 transition hover:text-cyan-200"
            >
              <BriefcaseBusiness size={17} />
              LinkedIn
              <ExternalLink size={13} />
            </a>

          </div>

          {/* PROFILE HIGHLIGHTS */}

          <div className="mt-8 grid gap-3 sm:grid-cols-2">

            <div className="rounded-lg border border-white/10 p-4">
              <p className="text-xs uppercase tracking-wider text-cyan-200">
                Certification
              </p>
              <p className="mt-2 text-sm font-semibold text-white">
                AWS Solutions Architect – Associate
              </p>
            </div>

            <div className="rounded-lg border border-white/10 p-4">
              <p className="text-xs uppercase tracking-wider text-cyan-200">
                Specialization
              </p>
              <p className="mt-2 text-sm font-semibold text-white">
                Cloud & DevOps Engineering
              </p>
            </div>

          </div>

          <a
            href={profile.resume}
            className="mt-8 inline-flex items-center gap-2 rounded-lg bg-white px-5 py-3 text-sm font-semibold text-black transition hover:bg-cyan-100"
          >
            <Download size={17} />
            Download Resume
          </a>
        </Reveal>

        {/* RESUME PREVIEW */}

        <Reveal
          delay={0.08}
          className="glass rounded-lg p-5 sm:p-8"
        >
          <div className="max-h-[850px] overflow-y-auto rounded-lg border border-white/10 bg-white p-5 text-zinc-950 sm:p-7">

            {/* HEADER */}

            <div className="flex flex-col justify-between gap-4 border-b border-zinc-200 pb-5 sm:flex-row sm:items-start">

              <div>
                <p className="text-2xl font-bold">
                  {profile.name}
                </p>

                <p className="mt-1 text-sm font-semibold text-zinc-700">
                  AWS Cloud & DevOps Engineer
                </p>

                <p className="mt-2 text-xs text-zinc-500">
                  {profile.location}
                </p>
              </div>

              <span className="rounded-lg bg-zinc-950 px-3 py-2 text-xs font-semibold text-white">
                RESUME
              </span>

            </div>

            <div className="mt-5 grid gap-6">

              {/* SUMMARY */}

              <div>
                <p className="text-sm font-bold text-zinc-950">
                  Professional Summary
                </p>

                <p className="mt-2 text-sm leading-6 text-zinc-700">
                  AWS Certified Solutions Architect – Associate
                  and DevOps Engineer Intern with hands-on experience
                  deploying containerized MERN applications on AWS
                  EKS using Docker, Kubernetes, Helm, and Terraform.
                  Built CI/CD pipelines with GitHub Actions, GitOps
                  workflows with Argo CD, and monitoring solutions
                  using Prometheus and Grafana.
                </p>
              </div>

              {/* SKILLS */}

              <div>
                <p className="text-sm font-bold text-zinc-950">
                  Technical Skills
                </p>

                <div className="mt-3 grid gap-3 sm:grid-cols-2">

                  {skillGroups.map((group) => (
                    <div
                      key={group.title}
                      className="rounded-lg border border-zinc-200 p-3"
                    >
                      <p className="text-xs font-bold text-zinc-950">
                        {group.title}
                      </p>

                      <p className="mt-1 text-xs leading-5 text-zinc-600">
                        {group.skills.join(" / ")}
                      </p>
                    </div>
                  ))}

                </div>
              </div>

              {/* EXPERIENCE */}

              <div>
                <p className="text-sm font-bold text-zinc-950">
                  Professional Experience
                </p>

                {experience.map((item) => (
                  <div key={item.company} className="mt-3">

                    <div className="flex flex-wrap justify-between gap-2">
                      <p className="text-sm font-bold text-zinc-900">
                        {item.role} — {item.company}
                      </p>

                      <p className="text-xs text-zinc-500">
                        {item.period}
                      </p>
                    </div>

                    <ul className="mt-2 list-disc space-y-1 pl-4 text-xs leading-5 text-zinc-700">
                      {item.achievements.map((achievement) => (
                        <li key={achievement}>
                          {achievement}
                        </li>
                      ))}
                    </ul>

                  </div>
                ))}
              </div>

              {/* PROJECTS */}

              <div>
                <p className="text-sm font-bold text-zinc-950">
                  Projects
                </p>

                <div className="mt-3 grid gap-4">

                  {featuredProjects.map((project) => (
                    <div key={project.title}>

                      <p className="text-xs font-bold text-zinc-950">
                        {project.title} — {project.subtitle}
                      </p>

                      <p className="mt-1 text-xs leading-5 text-zinc-700">
                        {project.description}
                      </p>

                      <p className="mt-1 text-xs leading-5 text-zinc-500">
                        <span className="font-semibold">
                          Stack:
                        </span>{" "}
                        {project.stack.join(", ")}
                      </p>

                    </div>
                  ))}

                </div>
              </div>

              {/* CERTIFICATIONS */}

              <div>
                <p className="text-sm font-bold text-zinc-950">
                  Certifications & Courses
                </p>

                <div className="mt-3 grid gap-2 sm:grid-cols-2">

                  {certifications.map((item) => (
                    <div
                      key={item.title}
                      className="rounded-lg border border-zinc-200 p-3"
                    >
                      <p className="text-xs font-bold text-zinc-900">
                        {item.title}
                      </p>

                      <p className="mt-1 text-xs text-zinc-600">
                        {item.issuer}
                      </p>

                      <p className="mt-1 text-xs text-zinc-500">
                        {item.period}
                      </p>
                    </div>
                  ))}

                </div>
              </div>

              {/* EDUCATION */}

              <div>
                <p className="text-sm font-bold text-zinc-950">
                  Education
                </p>

                <div className="mt-3 grid gap-3">

                  {education.map((item) => (
                    <div key={item.degree}>
                      <p className="text-xs font-bold text-zinc-900">
                        {item.degree}
                      </p>

                      <p className="mt-1 text-xs text-zinc-600">
                        {item.institution}, {item.location}
                      </p>

                      <p className="mt-1 text-xs text-zinc-500">
                        {item.period} · {item.status}
                      </p>
                    </div>
                  ))}

                </div>
              </div>

            </div>
          </div>

          {/* PDF ACTIONS */}

          <div className="mt-5 flex flex-wrap gap-3">

            <a
              href={profile.resume}
              className="inline-flex items-center gap-2 rounded-lg bg-white px-5 py-3 text-sm font-semibold text-black transition hover:bg-cyan-100"
            >
              <Download size={17} />
              Download PDF
            </a>

            <a
              href={profile.resume}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-white/15 px-5 py-3 text-sm font-semibold text-white transition hover:border-cyan-300/50 hover:text-cyan-100"
            >
              <ExternalLink size={17} />
              Open PDF
            </a>

          </div>
        </Reveal>

      </section>

      {/* TECHNICAL SKILLS */}

      <section className="mt-16">

        <Reveal className="mb-6">
          <p className="text-sm font-semibold uppercase text-cyan-200">
            Technical Expertise
          </p>

          <h2 className="mt-2 text-3xl font-semibold text-white">
            Technologies & Skills
          </h2>

          <p className="mt-3 leading-7 text-zinc-400">
            Technologies and tools I work with across cloud
            infrastructure, DevOps automation, observability,
            and application development.
          </p>
        </Reveal>

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">

          {skillGroups.map((group, index) => {
            const Icon = iconMap[group.title] || Code2;

            return (
              <Reveal
                key={group.title}
                delay={index * 0.04}
                className="glass rounded-lg p-6"
              >

                <div className="flex items-center gap-3">

                  <div className="rounded-lg border border-cyan-300/20 bg-cyan-300/10 p-2.5 text-cyan-200">
                    <Icon size={21} />
                  </div>

                  <h3 className="font-semibold text-white">
                    {group.title}
                  </h3>

                </div>

                <p className="mt-4 text-sm leading-6 text-zinc-400">
                  {group.description}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">

                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-xs text-zinc-200 transition hover:border-cyan-300/40 hover:text-cyan-200"
                    >
                      {skill}
                    </span>
                  ))}

                </div>

              </Reveal>
            );
          })}

        </div>

      </section>

      {/* PROFESSIONAL EXPERIENCE */}

      <section className="mt-16">

        <Reveal className="mb-6">
          <p className="text-sm font-semibold uppercase text-amber-200">
            Career Journey
          </p>

          <h2 className="mt-2 text-3xl font-semibold text-white">
            Professional Experience
          </h2>
        </Reveal>

        <div className="grid gap-5">

          {experience.map((item) => (
            <Reveal
              key={item.company}
              className="glass rounded-lg p-6 sm:p-8"
            >

              <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">

                <div>
                  <div className="flex items-center gap-3">
                    <BriefcaseBusiness
                      size={22}
                      className="text-cyan-200"
                    />

                    <h3 className="text-xl font-semibold text-white">
                      {item.role}
                    </h3>
                  </div>

                  <p className="mt-2 font-medium text-cyan-200">
                    {item.company}
                  </p>

                  <p className="mt-1 text-sm text-zinc-400">
                    {item.location}
                  </p>
                </div>

                <span className="w-fit rounded-lg border border-white/10 px-3 py-2 text-sm text-zinc-300">
                  {item.period}
                </span>

              </div>

              <ul className="mt-6 grid gap-4">

                {item.achievements.map((achievement) => (
                  <li
                    key={achievement}
                    className="flex gap-3 text-sm leading-7 text-zinc-300"
                  >
                    <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-cyan-300" />
                    {achievement}
                  </li>
                ))}

              </ul>

            </Reveal>
          ))}

        </div>

      </section>

      {/* FEATURED PROJECTS */}

      <section className="mt-16">

        <Reveal className="mb-6">
          <p className="text-sm font-semibold uppercase text-green-200">
            Hands-on Experience
          </p>

          <h2 className="mt-2 text-3xl font-semibold text-white">
            Featured Cloud & DevOps Projects
          </h2>
        </Reveal>

        <div className="grid gap-5 lg:grid-cols-2">

          {featuredProjects.map((project, index) => (
            <Reveal
              key={project.title}
              delay={index * 0.05}
              className="glass rounded-lg p-6"
            >

              <div className="flex items-center justify-between gap-3">

                <span className="text-xs font-semibold uppercase tracking-wider text-cyan-200">
                  {project.category}
                </span>

                <span className="rounded-full border border-white/10 px-3 py-1 text-xs text-zinc-400">
                  0{index + 1}
                </span>

              </div>

              <h3 className="mt-4 text-xl font-semibold text-white">
                {project.title}
              </h3>

              <p className="mt-1 text-sm text-zinc-400">
                {project.subtitle}
              </p>

              <p className="mt-4 text-sm leading-7 text-zinc-300">
                {project.description}
              </p>

              <div className="mt-5 flex flex-wrap gap-2">

                {project.stack.map((technology) => (
                  <span
                    key={technology}
                    className="rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-xs text-zinc-300"
                  >
                    {technology}
                  </span>
                ))}

              </div>

            </Reveal>
          ))}

        </div>

      </section>

      {/* CERTIFICATIONS */}

      <section className="mt-16">

        <Reveal className="mb-6">
          <p className="text-sm font-semibold uppercase text-amber-200">
            Professional Credentials
          </p>

          <h2 className="mt-2 text-3xl font-semibold text-white">
            Certifications & Learning
          </h2>
        </Reveal>

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">

          {certifications.map((item, index) => (
            <Reveal
              key={item.title}
              delay={index * 0.04}
              className="glass rounded-lg p-5"
            >

              <div className="flex items-center gap-3 text-cyan-200">
                <Award size={22} />

                <span className="text-xs font-semibold uppercase tracking-wider">
                  {item.type}
                </span>
              </div>

              <h3 className="mt-4 font-semibold leading-6 text-white">
                {item.title}
              </h3>

              <p className="mt-2 text-sm text-zinc-400">
                {item.issuer}
              </p>

              <p className="mt-3 text-xs text-zinc-500">
                {item.period}
              </p>

            </Reveal>
          ))}

        </div>

      </section>

      {/* EDUCATION */}

      <section className="mt-16">

        <Reveal className="mb-6">
          <p className="text-sm font-semibold uppercase text-cyan-200">
            Academic Background
          </p>

          <h2 className="mt-2 text-3xl font-semibold text-white">
            Education
          </h2>
        </Reveal>

        <div className="grid gap-5 md:grid-cols-2">

          {education.map((item, index) => (
            <Reveal
              key={item.degree}
              delay={index * 0.05}
              className="glass rounded-lg p-6"
            >

              <GraduationCap
                size={26}
                className="text-cyan-200"
              />

              <h3 className="mt-4 text-lg font-semibold text-white">
                {item.degree}
              </h3>

              <p className="mt-2 text-sm text-cyan-200">
                {item.institution}
              </p>

              <p className="mt-1 text-sm text-zinc-400">
                {item.location}
              </p>

              <div className="mt-5 flex items-center justify-between gap-3 border-t border-white/10 pt-4">

                <span className="text-sm text-zinc-300">
                  {item.period}
                </span>

                <span className="rounded-full border border-white/10 px-3 py-1 text-xs text-zinc-300">
                  {item.status}
                </span>

              </div>

            </Reveal>
          ))}

        </div>

      </section>

      {/* RECRUITER SNAPSHOT */}

      <section className="mb-20 mt-16">

        <Reveal className="glass rounded-lg p-6 sm:p-8">

          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">

            <div>
              <p className="text-sm font-semibold uppercase text-cyan-200">
                Recruiter Snapshot
              </p>

              <h2 className="mt-2 text-2xl font-semibold text-white">
                What I Bring to the Team
              </h2>
            </div>

            <span className="w-fit rounded-full border border-cyan-300/20 bg-cyan-300/10 px-4 py-2 text-sm text-cyan-200">
              AWS Cloud & DevOps Engineer
            </span>

          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">

            <div className="rounded-lg border border-white/10 bg-white/[0.03] p-5">
              <Cloud size={23} className="text-cyan-200" />

              <p className="mt-4 text-xs uppercase tracking-wider text-zinc-400">
                Cloud Platform
              </p>

              <p className="mt-2 font-semibold text-white">
                AWS & Kubernetes
              </p>
            </div>

            <div className="rounded-lg border border-white/10 bg-white/[0.03] p-5">
              <GitBranch size={23} className="text-cyan-200" />

              <p className="mt-4 text-xs uppercase tracking-wider text-zinc-400">
                Automation
              </p>

              <p className="mt-2 font-semibold text-white">
                CI/CD & GitOps
              </p>
            </div>

            <div className="rounded-lg border border-white/10 bg-white/[0.03] p-5">
              <Activity size={23} className="text-cyan-200" />

              <p className="mt-4 text-xs uppercase tracking-wider text-zinc-400">
                Observability
              </p>

              <p className="mt-2 font-semibold text-white">
                Prometheus & Grafana
              </p>
            </div>

            <div className="rounded-lg border border-white/10 bg-white/[0.03] p-5">
              <Award size={23} className="text-cyan-200" />

              <p className="mt-4 text-xs uppercase tracking-wider text-zinc-400">
                Certification
              </p>

              <p className="mt-2 font-semibold text-white">
                AWS Solutions Architect
              </p>
            </div>

          </div>

          <div className="mt-8 border-t border-white/10 pt-6">

            <h3 className="font-semibold text-white">
              Core Technologies
            </h3>

            <div className="mt-4 flex flex-wrap gap-2">

              {[
                "AWS",
                "Docker",
                "Kubernetes",
                "Terraform",
                "Helm",
                "GitHub Actions",
                "Argo CD",
                "Prometheus",
                "Grafana",
                "Loki",
                "Linux",
              ].map((skill) => (
                <span
                  key={skill}
                  className="rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm text-zinc-300"
                >
                  {skill}
                </span>
              ))}

            </div>

          </div>

          <div className="mt-8">
            <a
              href={profile.resume}
              className="inline-flex items-center gap-2 rounded-lg bg-white px-5 py-3 text-sm font-semibold text-black transition hover:bg-cyan-100"
            >
              <Download size={17} />
              Download My Resume
            </a>
          </div>

        </Reveal>

      </section>

    </PageMotion>
  );
}
