import pmAgent from "./pm";
import uxAgent from "./ux";
import devAgent from "./dev";
import qaAgent from "./qa";
import businessAgent from "./business";
import automationAgent from "./automation";
import marketingAgent from "./marketing";

export function decideAgent(input: string) {
  input = input.toLowerCase();

  if (input.includes("design") || input.includes("ui") || input.includes("ux"))
    return "ux";
  if (input.includes("code") || input.includes("bug") || input.includes("dev"))
    return "dev";
  if (input.includes("qa") || input.includes("test"))
    return "qa";
  if (input.includes("business") || input.includes("startup"))
    return "business";
  if (input.includes("automation") || input.includes("workflow"))
    return "automation";
  if (input.includes("marketing") || input.includes("ads") || input.includes("social"))
    return "marketing";

  return "pm"; // default
}

export function getAgentPrompt(agent: string) {
  switch (agent) {
    case "pm": return pmAgent;
    case "ux": return uxAgent;
    case "dev": return devAgent;
    case "qa": return qaAgent;
    case "business": return businessAgent;
    case "automation": return automationAgent;
    case "marketing": return marketingAgent;
    default: return pmAgent;
  }
}

