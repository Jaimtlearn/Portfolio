import { Terminal, Cloud, Code } from 'lucide-react';

export const personalInfo = {
    name: "Jaimit Patel",
    role: "DevOps Engineer",
    location: "Ahmedabad, Gujarat",
    email: "jaimitpatel.1432@gmail.com",
    github: "https://github.com/Jaimtlearn",
    linkedin: "https://www.linkedin.com/in/jaimit2002/",
    phone: "+91 75728 16331",
    instagram: "https://www.instagram.com/jaimit2002/",
    about: "Passionate DevOps Engineer with a knack for automation, cloud infrastructure, and security."
};

export const experiences = [
    {
        company: "NetAI Inc",
        role: "DevOps Engineer",
        location: "Ahmedabad, Gujarat",
        period: "July 2024 - Present",
        description: [
            "Automated server configuration using Ansible playbooks and custom roles.",
            "Designed and maintained CI/CD pipelines in Bitbucket for automated builds and deployments.",
            "Developed custom Prometheus scrapers to collect system and application metrics.",
            "Monitored system performance and reliability using Prometheus and Grafana dashboards.",
            "Optimized database performance by analyzing Prometheus metrics and system trends.",
            "Maintained and enhanced backend APIs using Python Flask.",
            "Set up and managed a Kubernetes cluster with HPA, storage classes, and RBAC permissions.",
            "Provisioned and managed AWS infrastructure using Terraform (IaC).",
            "Built CI/CD pipelines with integrated testing and automatic deployment to dev and staging environments."
        ]
    }
];

export const skills = [
    {
        category: "DevOps & Infrastructure",
        items: ["Linux", "Networking", "Ansible", "Terraform", "Nginx", "SSL Management", "Domain Handling"],
        icon: Terminal
    },
    {
        category: "Cloud & Automation",
        items: ["AWS EC2", "AWS EKS", "AWS ECS", "CodePipeline", "CodeBuild", "AWS S3", "AWS VPC", "VPN Tunnel", "Subnets", "Route Table", "NAT Gateway"],
        icon: Cloud
    },
    {
        category: "CI/CD & Version Control",
        items: ["Git", "GitHub", "GitHub Actions", "Jenkins", "Bitbucket", "Bitbucket Pipeline", "Git Agents", "Jira", "RabbitMQ (Bot)", "Rovo (Bot)", "GitHub Copilot"],
        icon: Code
    },
    {
        category: "Languages & Scripting",
        items: ["Bash", "Python", "Rust", "Go"],
        icon: Terminal
    },
    {
        category: "Currently Learning",
        items: ["Rust", "Go"],
        icon: Code
    }
];
