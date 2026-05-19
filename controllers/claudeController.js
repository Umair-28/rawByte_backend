import { anthropic } from "../config/claude.js";
import { RandomTopicGeneratorPrompt } from "../prompt/index.js";

export const generateRandomTopic = async (req, res) => {
  const msg = await anthropic.messages.create({
    model: "claude-sonnet-4-6",
    max_tokens: 8000,
    system: RandomTopicGeneratorPrompt,
    messages: [{ role: "user", content: "next" }],
  });
  const text = msg.content[0].text;
  const data = JSON.parse(text);
  return res.json({
    status: true,
    message: "Random topic generated successfully",
    data,
  });
};
