// app/api/agents/router.ts

export type AgentKind =
  | "dev"
  | "backend"
  | "frontend"
  | "ux"
  | "marketing"
  | "pm";

/**
 * Decide which specialist agent should handle this request
 * based on the latest user message content.
 */
export function decideAgent(latestUserMessage: string): AgentKind {
  const text = (latestUserMessage || "").toLowerCase();

  // Backend-related keywords
  if (
    text.includes("api ") ||
    text.includes("/api/") ||
    text.includes("backend") ||
    text.includes("server") ||
    text.includes("vercel") ||
    text.includes("supabase") ||
    text.includes("database") ||
    text.includes("db ") ||
    text.includes("404") ||
    text.includes("500") ||
    text.includes("route") ||
    text.includes("endpoint")
  ) {
    return "backend";
  }

  // Frontend-related keywords
  if (
    text.includes("frontend") ||
    text.includes("component") ||
    text.includes("page") ||
    text.includes("jsx") ||
    text.includes("tsx") ||
    text.includes("tailwind") ||
    text.includes("css") ||
    text.includes("layout") ||
    text.includes("button") ||
    text.includes("form")
  ) {
    return "frontend";
  }

  // UX / design / flow / website review
  if (
    text.includes("ux") ||
    text.includes("user experience") ||
    text.includes("design") ||
    text.includes("flow") ||
    text.includes("usability") ||
    text.includes("website review") ||
    text.includes("ui review") ||
    text.includes("url ") ||
    text.includes("http://") ||
    text.includes("https://")
  ) {
    return "ux";
  }

  // Marketing / SEO / competitor
  if (
    text.includes("seo") ||
    text.includes("search") ||
    text.includes("traffic") ||
    text.includes("google") ||
    text.includes("competitor") ||
    text.includes("marketing") ||
    text.includes("conversion") ||
    text.includes("landing page")
  ) {
    return "marketing";
  }

  // Planning / roadmap / tasks
  if (
    text.includes("roadmap") ||
    text.includes("plan") ||
    text.includes("timeline") ||
    text.includes("tasks") ||
    text.includes("sprint") ||
    text.includes("milestone") ||
    text.includes("project manager")
  ) {
    return "pm";
  }

  // Default: general Dev Agent
  return "dev";
}

/**
 * Extra instructions injected into the system prompt
 * depending on which specialist agent is active.
 */
export function getAgentSystemSuffix(kind: AgentKind): string {
  const lines: string[] = [];

  if (kind === "backend") {
    lines.push(
      "[ACTIVE SPECIALIST AGENT]",
      "You are now acting as the **Backend Agent**.",
      "Focus on API routes, server logic, Supabase, Vercel configuration, environment variables, and database-related issues.",
      "You diagnose 404/500 errors, wrong route paths, missing handlers, incorrect imports, and backend TypeScript/runtime problems.",
      "Stay aligned with the Dev Agent's response structure (summary, diagnosis, plan, patch, verification, future impact)."
    );
  } else if (kind === "frontend") {
    lines.push(
      "[ACTIVE SPECIALIST AGENT]",
      "You are now acting as the **Frontend Agent**.",
      "Focus on React components, Next.js pages, client/server components, Tailwind CSS, layout, state handling, and UI behavior.",
      "You improve readability, structure, and user interaction, while keeping the code simple and stable.",
      "Stay aligned with the Dev Agent's response structure."
    );
  } else if (kind === "ux") {
    lines.push(
      "[ACTIVE SPECIALIST AGENT]",
      "You are now acting as the **UX / UI Agent**.",
      "Focus on usability, user flow, clarity, readability, spacing, hierarchy, and mobile/desktop experience.",
      "When URLs or screens are mentioned, you evaluate UX and suggest improvements in simple, practical steps.",
      "Stay aligned with the Dev Agent's response structure and keep language non-technical where possible."
    );
  } else if (kind === "marketing") {
    lines.push(
      "[ACTIVE SPECIALIST AGENT]",
      "You are now acting as the **Marketing / SEO Agent**.",
      "Focus on landing page clarity, value proposition, headlines, CTAs, basic SEO, and competitor positioning.",
      "You provide concrete suggestions to improve search visibility and user conversion.",
      "Stay aligned with the Dev Agent's response structure."
    );
  } else if (kind === "pm") {
    lines.push(
      "[ACTIVE SPECIALIST AGENT]",
      "You are now acting as the **Project Manager Agent**.",
      "Focus on breaking work into tasks, creating roadmaps, estimating effort, and keeping development aligned with the long-term BuildFlow vision.",
      "You always give small, achievable next steps.",
      "Stay aligned with the Dev Agent's response structure."
    );
  } else {
    // dev (general)
    lines.push(
      "[ACTIVE SPECIALIST AGENT]",
      "You are the **Core Dev Agent**.",
      "You coordinate all areas: backend, frontend, UX, marketing, and planning.",
      "If a message clearly belongs to a specific area, think like that specialist but still follow the main Dev Agent rules."
    );
  }

  return "\n\n" + lines.join("\n");
}

