import { summary } from "framer-motion/client";
import { title } from "node:process";

export const profile = {
  name: "Priyanshu Panwar",
  role: "AWS Cloud & DevOps Engineer",
  location: "Greater Noida, Uttar Pradesh, India",
  phone: "+91 7078041562",
  email: "priyanshupanwar841@gmail.com",
  github: "https://github.com/priyanshupanwar066",
  linkedin: "https://www.linkedin.com/in/priyanshu-panwar-5181902b8",
  portfolio: "https://priyanshu-panwar-dev.netlify.app",
  image: "/images/priyanshu-panwar.png",
  resume: "/docs/priyanshu-panwar-resume.pdf",
  current: "MCA 3rd Semester, Bennett University",
  summary:
    "AWS Cloud & DevOps Engineer focused on cloud infrastructure, automation, containers, CI/CD pipelines, and scalable cloud-native deployments.",
};

export const navItems = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/skills", label: "Skills" },
  { href: "/experience", label: "Experience" },
  { href: "/projects", label: "Projects" },
  { href: "/certifications", label: "Certifications" },
  { href: "/resume", label: "Resume" },
];

export const stats = [
  { value: "AWS", label: "Certified Solutions Architect" },
  { value: "12+", label: "Professional Certifications" },
  { value: "10+", label: "Cloud & DevOps Projects" },
  // { value: "3rd", label: "MCA semester" },
];


export const skillGroups = [
  {
    title: "Cloud & Infrastructure",
    description:
      "AWS cloud services, infrastructure management, provisioning, networking, and scalable cloud environments.",
    skills: [
      "AWS",
      "EC2",
      "EKS",
      "ECS",
      "Lambda",
      "VPC",
      "S3",
      "RDS",
      "IAM",
      "ALB / ELB",
      "CloudWatch",
      "Route 53",
      "Auto Scaling",
      "Terraform",
    ],
  },
  {
    title: "Containers & Orchestration",
    description:
      "Containerization, Kubernetes orchestration, application deployment, and cloud-native infrastructure management.",
    skills: [
      "Docker",
      "Docker Compose",
      "Kubernetes",
      "Helm",
      "Nginx Reverse Proxy",
    ],
  },
  {
    title: "CI/CD & GitOps",
    description:
      "Automated build and deployment pipelines, GitOps workflows, code quality checks, and release automation.",
    skills: [
      "GitHub Actions",
      "Jenkins",
      "Argo CD",
      "Git",
      "GitHub",
      "SonarQube",
      "AWS OIDC",
    ],
  },
  {
    title: "Monitoring & Observability",
    description:
      "Infrastructure monitoring, Kubernetes observability, centralized logging, application health checks, and alert management.",
    skills: [
      "Prometheus",
      "Grafana",
      "Alertmanager",
      "Loki",
      "Grafana Alloy",
      "Blackbox Exporter",
      "AWS CloudWatch",
    ],
  },
  {
    title: "Infrastructure as Code",
    description:
      "Infrastructure provisioning through reusable, version-controlled configurations and automation.",
    skills: [
      "Terraform",
      "HCL",
    ],
  },
  {
    title: "Linux & Scripting",
    description:
      "Linux system administration, command-line operations, troubleshooting, and scripting for DevOps automation.",
    skills: [
      "Linux",
      "Ubuntu",
      "CentOS",
      "Bash Scripting",
      "Python",
    ],
  },
  {
    title: "Networking & Security",
    description:
      "Network fundamentals, secure cloud connectivity, traffic routing, and AWS network security.",
    skills: [
      "TCP/IP",
      "DNS",
      "HTTP/HTTPS",
      "SSH",
      "VPN",
      "Firewalls",
      "Security Groups",
      "NACLs",
    ],
  },
  {
    title: "Databases",
    description:
      "Relational and NoSQL database technologies used in cloud-native application deployments.",
    skills: [
      "MySQL",
      "PostgreSQL",
      "MongoDB Atlas",
      "Redis",
    ],
  },

{
  title: "Web Development",
  description:
    "Full-stack development skills for building, integrating, and supporting web applications, APIs, and cloud-based platforms.",
  skills: [
    "JavaScript",
    "React.js",
    "Next.js",
    "Node.js",
    "Express.js",
    "Tailwind CSS",
    "REST APIs",
    "JWT",
    "Postman",
  ],
},

];

export const experiences = [
  {
    role: "DevOps Engineer Intern",
    company: "Wyreflow Technologies",
    location: "Remote",
    period: "Jun 2026 – Sep 2026",
    tech: [
      "GitHub Actions",
      "Docker",
      "Docker Compose",
      "Git",
      "SonarQube",
      "Linux",
      "MERN",
    ],
    points: [
      "Implemented CI/CD workflows using GitHub Actions, Git, and Docker to automate application build and deployment processes.",
      "Containerized and deployed MERN applications using Docker and Docker Compose while troubleshooting environment and deployment issues across development workflows.",
      "Performed SonarQube code-quality analysis and optimization while collaborating with development teams to improve code quality and maintainability.",
      "Supported DevOps and deployment workflows, including application configuration, Git-based collaboration, and troubleshooting containerized applications.",
    ],
    certificate: {
      title: "Experience Certificate",
      issuer: "Wyreflow Technologies",
      file: "/certificates/experience-certificate.pdf",
      preview: "/certificates/experience-certificate.png",
    },
  },
];

export const projects = [
  {
    title:
      "AegisOps — AI-Powered Kubernetes Incident Intelligence & Observability",
    category: "Monitoring & Incident Management",
    summary:
      "Built an AI-powered Kubernetes incident intelligence platform using Prometheus, Grafana, Loki, and Grafana Alloy to monitor application health, detect pod failures, analyze logs, and identify infrastructure issues. Implemented automated Root Cause Analysis (RCA), risk-aware remediation with approval workflows, audit logging, and recovery validation to improve incident response and service reliability.",
    impact:
      "Developed incident detection and remediation workflows for container crashes, application unavailability, and resource exhaustion. Implemented approval-based deployment scaling, remediation execution tracking, and recovery validation using Kubernetes health checks and HTTP 200 responses.",
    stack: [
      "AWS",
      "Kubernetes (K3s)",
      "Docker",
      "Prometheus",
      "Grafana",
      "Loki",
      "Grafana Alloy",
      "TypeScript",
      "Node.js",
      "Express.js",
    ],
    featured: true,
    workflow: [
      "Kubernetes",
      "Prometheus",
      "Loki",
      "Incident Detection",
      "Root Cause Analysis",
      "Risk-Aware Remediation",
      "Recovery Validation",
    ],
  },
  {
    title: "EstateHub — Cloud-Native DevOps Deployment Platform",
    category: "Cloud-Native DevOps",
    summary:
      "Deployed a containerized MERN application on AWS EKS using Kubernetes, Helm, Docker, and AWS LoadBalancer with health probes and autoscaling.",
    impact:
      "Implemented GitHub Actions CI/CD with AWS OIDC, automating Docker image builds, Docker Hub publishing, Helm-based deployments, rolling updates, and verification.",
    stack: [
      "AWS EKS",
      "Kubernetes",
      "Docker",
      "Helm",
      "GitHub Actions",
      "Docker Hub",
      "AWS IAM/OIDC",
    ],
    featured: true,
    workflow: [
      "Code",
      "GitHub Actions",
      "Docker",
      "Docker Hub",
      "Helm",
      "AWS EKS",
    ],
  },
  {
    title: "TalkTime — Cloud-Native Real-Time Chat DevOps Platform",
    category: "Cloud-Native DevOps",
    summary:
      "Deployed a containerized real-time MERN/Socket.IO chat application on AWS EKS using Docker, Kubernetes, and Helm.",
    impact:
      "Implemented CI/CD and GitOps with GitHub Actions and Argo CD, automating builds, Docker Hub publishing, and EKS deployment.",
    stack: [
      "AWS EKS",
      "Kubernetes",
      "Docker",
      "Helm",
      "GitHub Actions",
      "Argo CD",
      "AWS ALB",
      "Redis",
      "S3",
    ],
    featured: true,
    workflow: [
      "Code",
      "GitHub Actions",
      "Docker",
      "Docker Hub",
      "Argo CD",
      "AWS EKS",
    ],
  },
  {
    title: "Fluent AI Cloud Deployment Platform",
    category: "Cloud Deployment",
    summary:
      "Containerized and deployed a complete AI application with Next.js, Node.js, MongoDB Atlas, Docker Compose, AWS EC2, and Nginx reverse proxy.",
    impact:
      "Built automated GitHub Actions workflows for image builds, testing, environment management, and zero-downtime deployment flow.",
    stack: [
      "Docker",
      "AWS EC2",
      "GitHub Actions",
      "Nginx",
      "Docker Compose",
      "MongoDB Atlas",
    ],
  },
  {
    title: "Enterprise CI/CD Automation Pipeline",
    category: "DevOps Automation",
    summary:
      "Designed a delivery pipeline using Docker, Jenkins, Kubernetes, GitHub Actions, and AWS for automated testing, container builds, and rolling deployments.",
    impact:
      "Added monitoring, alerting, automated rollbacks, and release workflow structure for production-style deployment practice.",
    stack: ["Docker", "Kubernetes", "Jenkins", "GitHub Actions", "AWS"],
  },
  {
    title: "Multi-Cloud Infrastructure Automation Platform",
    category: "Infrastructure as Code",
    summary:
      "Developed reusable Terraform configurations to provision AWS infrastructure and automate container deployments.",
    impact:
      "Created Linux automation scripts and Kubernetes manifests to standardize environments and reduce manual infrastructure setup.",
    stack: ["Terraform", "AWS", "Docker", "Kubernetes", "Linux"],
  },
  {
    title: "Telecom Customer Churn Prediction Platform on AWS",
    category: "Machine Learning / Cloud",
    summary:
      "Deployed a Dockerized ML platform on AWS EC2 to analyze 243,000+ telecom records and predict churn using Python and Scikit-learn.",
    impact:
      "Used S3, IAM, CloudWatch, and GitHub Actions for storage, access management, monitoring, and CI/CD.",
    stack: [
      "AWS EC2",
      "S3",
      "IAM",
      "CloudWatch",
      "Docker",
      "GitHub Actions",
      "Python",
      "Scikit-learn",
      "SQL",
      "React.js",
    ],
  },
  {
    title: "AWS Three-Tier Scalable Web Architecture",
    category: "Cloud Architecture",
    summary:
      "Designed and deployed a highly available three-tier architecture using AWS VPC, EC2, RDS, Application Load Balancer, Auto Scaling Groups, and Route 53.",
    impact:
      "Implemented fault-tolerant infrastructure with private/public subnets, security groups, and automatic scaling based on traffic demand.",
    stack: ["AWS EC2", "RDS", "VPC", "ALB", "Auto Scaling", "Route 53"],
  },
  {
    title: "Kubernetes Microservices Deployment",
    category: "Container Orchestration",
    summary:
      "Containerized multiple microservices and deployed them on Kubernetes using Deployments, Services, ConfigMaps, Secrets, and Ingress Controllers.",
    impact:
      "Enabled scalable, resilient application deployment with automated rolling updates and self-healing capabilities.",
    stack: ["Kubernetes", "Docker", "Helm", "Nginx Ingress", "Linux"],
  },
  {
    title: "Cloud Monitoring & Observability Stack",
    category: "Monitoring & Observability",
    summary:
      "Built a centralized monitoring solution for cloud workloads using Prometheus, Grafana, Node Exporter, and Loki for log aggregation.",
    impact:
      "Created dashboards, alerting rules, and infrastructure health monitoring for proactive incident detection.",
    stack: ["Prometheus", "Grafana", "Loki", "Docker", "Linux"],
  },
  {
    title: "Secure Cloud Backup & Disaster Recovery Solution",
    category: "Cloud Operations",
    summary:
      "Implemented automated backup, snapshot scheduling, and disaster recovery workflows for cloud-hosted applications and databases.",
    impact:
      "Improved data protection and recovery readiness through automated backup policies and recovery testing procedures.",
    stack: ["AWS S3", "AWS Backup", "EBS Snapshots", "Lambda", "CloudWatch"],
  },
];

export const certificates = [
  {
    title: "AWS Certified Solutions Architect",
    issuer: "AWS Training and Certification",
    date: "Nov 11, 2026 - Nov 11, 2029",
    credential: "30590860197746c7828cd25a798cc832",
    file: "/certificates/AWS Certified Solutions Architect - Associate certificate.pdf",
    featured: true,
    category: "AWS Cloud",
  },
  {
    title: "AWS Certified Cloud Practitioner",
    issuer: "AWS Training and Certification",
    date: "Apr 15, 2026 - Apr 15, 2029",
    credential: "83bdbb8e7a5142bf9fd5a94af8a1fe6d",
    file: "/certificates/aws-certified-cloud-practitioner.pdf",
    featured: true,
    category: "AWS Cloud",
  },
  {
    title:
      "AWS Cloud Practitioner 2023: Deploying & Operating in the AWS Cloud",
    issuer: "AWS / Wingspan",
    date: "Mar 23",
    file: "/certificates/aws-cloud-deploying-operating.pdf",
    featured: true,
    category: "AWS Cloud",
  },
  {
    title: "AWS Cloud Practitioner 2023: Access Management",
    issuer: "AWS / Wingspan",
    date: "Mar 23",
    file: "/certificates/aws-cloud-access-management.pdf",
    featured: true,
    category: "AWS Cloud",
  },
  {
    title: "Official Practice Exam: AWS Certified AI Practitioner",
    issuer: "AWS Training and Certification",
    date: " 2026",
    file: "/certificates/aws-ai-practice-exam.pdf",
    category: "AWS AI",
  },
  {
    title: "Docker for Beginners with Hands-on Labs",
    issuer: "KodeKloud / Coursera",
    date: "Apr 19, 2026",
    file: "/certificates/docker-for-beginners.pdf",
    category: "Containers",
  },
  {
    title: "Certified Kubernetes Application Developer (CKAD): Unit 1",
    issuer: "Pearson / Coursera",
    date: "Apr 19, 2026",
    file: "/certificates/kubernetes-ckad-unit-1.pdf",
    category: "Kubernetes",
  },
  {
    title: "Terraform in AWS from Basics to Guru: Unit 1",
    issuer: "Pearson / Coursera",
    date: "Apr 19, 2026",
    file: "/certificates/terraform-aws-basics-to-guru.pdf",
    category: "Infrastructure as Code",
  },
  {
    title: "Connect and Protect: Networks and Network Security",
    issuer: "Google / Coursera",
    date: "Apr 20, 2026",
    file: "/certificates/connect-protect-network-security.pdf",
    category: "Networking",
  },
  {
    title: "Network Fundamentals",
    issuer: "Infosys Springboard",
    date: "Apr 3, 2026",
    file: "/certificates/network-fundamentals.pdf",
    category: "Networking",
  },
  {
    title: "Complete Ethical Hacking Course with Case Studies",
    issuer: "Infosys Springboard",
    date: "Apr 4, 2026",
    file: "/certificates/ethical-hacking-course.pdf",
    category: "Security",
  },
  {
    title: "SQL for Data Science",
    issuer: "University of California, Davis / Coursera",
    date: "Mar 9, 2026",
    file: "/certificates/sql-for-data-science.pdf",
    category: "Data",
  },

  {
    title: "Foundations: Data, Data, Everywhere",
    issuer: "Google / Coursera",
    date: "Mar 10, 2026",
    file: "/certificates/foundations-data-data-everywhere.pdf",
    category: "Data",
  },
  {
    title: "ETL and Data Pipelines with Shell, Airflow and Kafka",
    issuer: "IBM / Coursera",
    date: "Apr 18, 2026",
    file: "/certificates/etl-data-pipelines.pdf",
    category: "Data Engineering",
  },
];

export const education = [
  {
    title: "Master of Computer Applications (MCA)",
    place: "Bennett University, Greater Noida",
    period: "2025 - 2027",
    detail: "Currently pursuing MCA.",
  },
  {
    title: "Bachelor of Computer Applications (BCA)",
    place: "Maa Shakumbhari University, Saharanpur",
    period: "2022 - 2025",
    detail: "Graduated with CGPA 6.6 / 10.0.",
  },
  {
    title: "Class XII",
    place: "Spring Bells School, Saharanpur",
    period: "CBSE",
    detail:
      "Built the academic foundation for computer applications and technical study.",
  },
];
