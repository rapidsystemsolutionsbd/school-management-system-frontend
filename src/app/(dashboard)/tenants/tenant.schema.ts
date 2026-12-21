
import { z } from "zod";

const RESERVED_SUBDOMAINS = [
    // System & Infrastructure
    "api", "admin", "dashboard", "owner", "superadmin",
    "root", "system", "auth", "account", "login", "logout",

    // DevOps & Environment
    "dev", "test", "stage", "staging", "prod", "production",
    "beta", "alpha", "sandbox", "qa", "uat", "preview",

    // Networking & Services
    "www", "ftp", "smtp", "pop", "imap", "mail", "dns",
    "ns", "ns1", "ns2", "ns3", "gateway", "server",

    // Tools & Platforms
    "console", "jenkins", "git", "gitlab", "github",
    "monitor", "status", "logs", "metrics", "analytics",

    // Database
    "db", "mysql", "mongo", "mongodb", "redis", "postgres",
    "phpmyadmin", "pgadmin",

    // Security
    "secure", "security", "firewall", "vpn", "token", "session",

    // General
    "help", "support", "docs", "doc", "documentation",
    "blog", "forum", "community", "news",

    // E-commerce
    "shop", "store", "cart", "checkout", "payment",

    // Brand & Universal
    "developer", "team", "public", "private", "global",

    // Others
    "home", "portal", "client", "customer", "app",
    "service", "services",
];

export const tenantSchema = z.object({
    name: z
        .string()
        .trim()
        .min(1, "Tenant name is required.")
        .min(2, "Tenant name must be at least 2 characters.")
        .max(100, "Tenant name cannot exceed 100 characters."),

    subdomain: z
        .string()
        .trim()
        .toLowerCase()
        .min(1, "Subdomain is required.")
        .max(63, "Subdomain cannot exceed 63 characters.")
        .regex(
            /^[a-z0-9](?:[a-z0-9-]*[a-z0-9])?$/,
            "Enter a valid subdomain."
        )
        .refine(
            (value) => !RESERVED_SUBDOMAINS.includes(value),
            "This subdomain is reserved. Please choose another."
        ),

    adminEmail: z
        .string()
        .trim()
        .min(1, "Admin email is required.")
        .email("Enter a valid email address."),

    adminPassword: z
        .string()
        .min(8, "Password must be at least 8 characters.")
        .max(100, "Password cannot exceed 100 characters."),

    adminName: z
        .string()
        .trim()
        .min(1, "Admin name is required.")
        .min(2, "Admin name must be at least 2 characters.")
        .max(100, "Admin name cannot exceed 100 characters."),
});

export type TenantFormValues = z.infer<typeof tenantSchema>;
