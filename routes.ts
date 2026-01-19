import { z } from "zod";
import { insertAnalysisSchema, analysisResults, insertChatMessageSchema, chatMessages } from "./schema";

export const api = {
  analyze: {
    message: {
      method: "POST" as const,
      path: "/api/analyze/message",
      input: z.object({
        text: z.string().min(1),
        platform: z.enum(["sms", "whatsapp", "instagram", "general"]).default("general"),
      }),
      responses: {
        200: z.custom<typeof analysisResults.$inferSelect>(),
        500: z.object({ message: z.string() }),
      },
    },
    email: {
      method: "POST" as const,
      path: "/api/analyze/email",
      input: z.object({
        sender: z.string().email().optional(),
        subject: z.string().optional(),
        body: z.string().min(1),
      }),
      responses: {
        200: z.custom<typeof analysisResults.$inferSelect>(),
        500: z.object({ message: z.string() }),
      },
    },
    account: {
      method: "POST" as const,
      path: "/api/analyze/account",
      input: z.object({
        username: z.string().min(1),
        platform: z.enum(["instagram", "whatsapp"]).default("instagram"),
        bio: z.string().optional(),
        isPrivate: z.boolean().optional(),
        postCount: z.number().optional(),
        followerCount: z.number().optional(),
        followingCount: z.number().optional(),
      }),
      responses: {
        200: z.custom<typeof analysisResults.$inferSelect>(),
        500: z.object({ message: z.string() }),
      },
    },
    website: {
      method: "POST" as const,
      path: "/api/analyze/website",
      input: z.object({
        url: z.string().url(),
      }),
      responses: {
        200: z.custom<typeof analysisResults.$inferSelect>(),
        500: z.object({ message: z.string() }),
      },
    },
  },
  chat: {
    sendMessage: {
      method: "POST" as const,
      path: "/api/chat",
      input: z.object({
        message: z.string().min(1),
      }),
      responses: {
        200: z.object({
          response: z.string(),
        }),
        500: z.object({ message: z.string() }),
      },
    },
    history: {
      method: "GET" as const,
      path: "/api/chat/history",
      responses: {
        200: z.array(z.custom<typeof chatMessages.$inferSelect>()),
      },
    },
  },
  history: {
    list: {
      method: "GET" as const,
      path: "/api/history",
      responses: {
        200: z.array(z.custom<typeof analysisResults.$inferSelect>()),
      },
    },
  },
};
