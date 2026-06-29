/* eslint-disable no-console */
type LogLevel = "debug" | "info" | "warn" | "error";

interface LogPayload {
  message: string;
  level: LogLevel;
  timestamp: string;
  context?: string;
  error?: unknown;
  meta?: Record<string, unknown>;
}

class Logger {
  private isProduction = process.env.NODE_ENV === "production";

  private formatMessage({ level, message, timestamp, context, error, meta }: LogPayload): string {
    const contextStr = context ? `[${context}] ` : "";
    const metaStr = meta ? ` | Meta: ${JSON.stringify(meta)}` : "";
    const errorStr =
      error instanceof Error
        ? ` | Error: ${error.message}\nStack: ${error.stack}`
        : error
          ? ` | Error: ${JSON.stringify(error)}`
          : "";

    return `[${timestamp}] [${level.toUpperCase()}] ${contextStr}${message}${metaStr}${errorStr}`;
  }

  private log(
    level: LogLevel,
    message: string,
    context?: string,
    error?: unknown,
    meta?: Record<string, unknown>
  ) {
    if (level === "debug" && this.isProduction) {
      return;
    }

    const payload: LogPayload = {
      message,
      level,
      timestamp: new Date().toISOString(),
      context,
      error,
      meta,
    };

    const formatted = this.formatMessage(payload);

    switch (level) {
      case "debug":
        console.debug(formatted);
        break;
      case "info":
        console.info(formatted);
        break;
      case "warn":
        console.warn(formatted);
        break;
      case "error":
        console.error(formatted);
        break;
    }
  }

  public debug(message: string, context?: string, meta?: Record<string, unknown>) {
    this.log("debug", message, context, undefined, meta);
  }

  public info(message: string, context?: string, meta?: Record<string, unknown>) {
    this.log("info", message, context, undefined, meta);
  }

  public warn(message: string, context?: string, error?: unknown, meta?: Record<string, unknown>) {
    this.log("warn", message, context, error, meta);
  }

  public error(message: string, context?: string, error?: unknown, meta?: Record<string, unknown>) {
    this.log("error", message, context, error, meta);
  }
}

export const logger = new Logger();
