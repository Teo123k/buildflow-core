import pmAgent from "@/app/dev-agent/pm-agent";
import uxAgent from "@/app/dev-agent/ux-agent";
import devAgent from "@/app/dev-agent/backend-agent";
import router from "@/app/dev-agent/router";

export async function POST(req: Request) {
  const body = await req.json();

  // If "role" is provided, run the specific agent
  if (body.role) {
    switch (body.role) {
      case "pm":
        return Response.json(await pmAgent(body.input || ""));
      case "ux":
        return Response.json(await uxAgent(body.input || ""));
      case "dev":
        return Response.json(await devAgent(body.input || ""));
      default:
        return Response.json({ error: "Unknown agent role" }, { status: 400 });
    }
  }

  // If no "role", fall back to old behavior
  return router(req);
}

