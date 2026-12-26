import {
  Cloud,
  Boxes,
  GitBranch,
  Activity,
  Workflow,
  Terminal,
  Network,
  Database,
  Code2,
} from "lucide-react";
import SectionHeader from "@/components/SectionHeader";
import { PageMotion, Reveal } from "@/components/Reveal";
import { skillGroups } from "@/lib/profile";

export const metadata = {
  title: "Skills",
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

const strengths = [
  {
    label: "Cloud & Infrastructure",
    value:
      "Working with AWS services including EC2, EKS, ECS, S3, IAM, VPC, RDS, and Auto Scaling to deploy and manage cloud infrastructure.",
  },
  {
    label: "Containerization & Orchestration",
    value:
      "Building and deploying containerized applications using Docker, Docker Compose, Kubernetes, and Helm.",
  },
  {
    label: "CI/CD & GitOps Automation",
    value:
      "Automating Docker builds and application deployments using GitHub Actions, AWS OIDC, Jenkins, and Argo CD.",
  },
  {
    label: "Monitoring & Observability",
    value:
      "Monitoring Kubernetes workloads, application health, and infrastructure metrics using Prometheus, Grafana, Alertmanager, Loki, Grafana Alloy, and Blackbox Exporter.",
  },
  {
    label: "Infrastructure as Code",
    value:
      "Provisioning and managing AWS infrastructure using Terraform, reusable configurations, and version-controlled deployments.",
  },
  {
    label: "Linux & Scripting",
    value:
      "Working with Ubuntu, CentOS, Linux commands, Bash scripting, and Python for system administration and automation.",
  },
  {
    label: "Networking & Security",
    value:
      "Understanding TCP/IP, DNS, HTTP/HTTPS, SSH, VPN, firewalls, AWS Security Groups, and Network ACLs.",
  },
  {
    label: "Database Management",
    value:
      "Working with MongoDB Atlas, MySQL, PostgreSQL, and Redis for application data storage and management.",
  },
  {
    label: "Full-Stack Development",
    value:
      "Building and understanding web applications using JavaScript, React.js, Next.js, Node.js, Express.js, REST APIs, and Tailwind CSS.",
  },
];


export default function SkillsPage() {
  return (
    <PageMotion>
      <SectionHeader
        eyebrow="Skills"
        title="Cloud & DevOps Technologies for Building and Operating Modern Infrastructure"
        description="Hands-on experience with AWS, Docker, Kubernetes, Terraform, Linux, networking, and CI/CD automation through real-world cloud and DevOps projects."
      />

      <section className="mt-14 grid gap-5 lg:grid-cols-3">
        {skillGroups.map((group, index) => {
          const Icon = iconMap[group.title] || Cloud;
          return (
            <Reveal
              key={group.title}
              delay={index * 0.05}
              className="glass focus-ring rounded-lg p-6"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-lg border border-cyan-300/30 bg-cyan-300/10 text-cyan-200">
                <Icon size={23} aria-hidden="true" />
              </div>
              <h2 className="mt-5 text-xl font-semibold text-white">
                {group.title}
              </h2>
              <p className="mt-3 min-h-20 leading-7 text-zinc-400">
                {group.description}
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-lg border border-white/10 bg-white/4 px-3 py-2 text-sm text-zinc-200"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </Reveal>
          );
        })}
      </section>

      <section className="mt-16 grid gap-6 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
        <Reveal className="glass rounded-lg p-6 sm:p-8">
          <p className="text-sm font-semibold uppercase text-amber-200">
            Engineering Focus
          </p>

          <h2 className="mt-4 text-3xl font-semibold text-white">
            Cloud & DevOps first, full-stack aware.
          </h2>

          <p className="mt-5 leading-8 text-zinc-300">
            I focus on building, automating, and managing cloud-native
            infrastructure using AWS, Kubernetes, Docker, and Terraform. My
            experience includes CI/CD automation, GitOps workflows, and
            monitoring & observability with Prometheus, Grafana, and Loki. I
            also bring full-stack development knowledge to understand
            application architecture and streamline application deployments.
          </p>
        </Reveal>

        <div className="grid gap-4">
          {[
            {
              label: "Cloud & Infrastructure",
              value:
                "Working with AWS services including EC2, EKS, S3, IAM, VPC, RDS, and Terraform for infrastructure provisioning and cloud operations.",
            },
            {
              label: "Containers & Orchestration",
              value:
                "Building and deploying containerized applications using Docker, Docker Compose, Kubernetes, and Helm.",
            },
            {
              label: "CI/CD & GitOps Automation",
              value:
                "Automating application builds and deployments using GitHub Actions, AWS OIDC, Jenkins, and Argo CD.",
            },
            {
              label: "Monitoring & Observability",
              value:
                "Monitoring Kubernetes workloads, application health, and infrastructure metrics using Prometheus, Grafana, Loki, Grafana Alloy, and Blackbox Exporter.",
            },
            {
              label: "Linux, Networking & Security",
              value:
                "Comfortable with Linux administration, Bash scripting, networking fundamentals, SSH, firewalls, and AWS security configurations.",
            },
            {
              label: "Full-Stack Development",
              value:
                "Understanding MERN stack development, REST APIs, databases, and application architecture to support reliable cloud deployments.",
            },
          ].map((item, index) => (
            <Reveal
              key={item.label}
              delay={index * 0.05}
              className="glass rounded-lg p-5"
            >
              <p className="font-semibold text-white">{item.label}</p>
              <p className="mt-2 leading-7 text-zinc-400">{item.value}</p>
            </Reveal>
          ))}
        </div>
      </section>
    </PageMotion>
  );
}
