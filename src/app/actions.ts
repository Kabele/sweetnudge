"use server";

import { generateSweetMessage } from "@/ai/flows/generate-sweet-message";
import { improveSavedMessages } from "@/ai/flows/improve-saved-messages";
import { Tone, LoveLanguage } from "@/lib/types";
import { z } from "zod";

const generateSchema = z.object({
  tone: z.enum(["funny", "romantic", "supportive"]),
  loveLanguage: z.enum(["wordsOfAffirmation", "actsOfService", "receivingGifts", "qualityTime", "physicalTouch"]),
  contentPreferences: z.string(),
  history: z.array(z.string()).optional(),
});

export async function generateMessageAction(values: {
  tone: Tone;
  loveLanguage: LoveLanguage;
  contentPreferences: string;
  history?: string[];
}) {
  const parsed = generateSchema.safeParse(values);
  if (!parsed.success) {
    return { error: "Invalid input" };
  }
  try {
    const result = await generateSweetMessage(parsed.data);
    return { message: result.message };
  } catch (e) {
    console.error(e);
    return { error: "Failed to generate message." };
  }
}

const improveSchema = z.object({
  savedMessages: z.array(z.string()),
  feedback: z.string(),
  preferences: z.string(),
});

export async function improveMessageAction(values: {
  savedMessages: string[];
  feedback: string;
  preferences: string;
}) {
  const parsed = improveSchema.safeParse(values);
  if (!parsed.success) {
    return { error: "Invalid input" };
  }
  try {
    const result = await improveSavedMessages(parsed.data);
    return { message: result.improvedMessage };
  } catch (e) {
    console.error(e);
    return { error: "Failed to improve message." };
  }
}
