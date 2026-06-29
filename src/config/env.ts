import { z } from "zod";

const envSchema = z.object({
  NODE_ENV: z.enum(["development", "production", "test"]).default("development"),
  DATABASE_URL: z.string().min(1, "DATABASE_URL is required for Prisma connection"),
  NEXT_PUBLIC_APP_URL: z.string().url().default("http://localhost:3000"),
});

// Since Next.js performs static rendering checks, we wrap validation in a safe check
// so it handles build-time vs run-time environments correctly, or fails fast during runtime initialization.
const getEnv = () => {
  const processEnv = {
    NODE_ENV: process.env.NODE_ENV,
    DATABASE_URL: process.env.DATABASE_URL,
    NEXT_PUBLIC_APP_URL: process.env.NEXT_PUBLIC_APP_URL,
  };

  const parsed = envSchema.safeParse(processEnv);

  if (!parsed.success) {
    console.error("❌ Invalid environment variables:", parsed.error.format());

    // We throw a fatal error on the server to fail fast during startup.
    // In build or test steps, we might want to fail or mock, so we check.
    if (typeof window === "undefined" && process.env.NODE_ENV !== "test") {
      throw new Error("Fatal: Invalid environment configuration. See console for details.");
    }

    // Fallback/partial mock returns for compiling/client environments
    return processEnv as unknown as z.infer<typeof envSchema>;
  }

  return parsed.data;
};

export const env = getEnv();
