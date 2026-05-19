import Anthropic from "@anthropic-ai/sdk";

const key = process.env.ANTHROPIC_API_KEY || "";
if (!key) {
  console.warn("No ANTHROPIC_API_KEY found in environment.");
}


export const anthropic = new Anthropic({
  apiKey: key,
});


