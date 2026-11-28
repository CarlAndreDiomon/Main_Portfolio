import { vGoogleProfile } from "@convex-dev/auth/methods/google/server";
import { v } from "convex/values";
import { internalMutation } from "./_generated/server";
import { ADMIN_EMAIL } from "./adminAuth";

export const createGoogleUser = internalMutation({
  args: {
    method: v.object({
      name: v.literal("google"),
      profile: vGoogleProfile,
    }),
  },
  returns: v.id("users"),
  handler: async (ctx, { method }) => {
    const email = method.profile.email?.trim().toLowerCase();
    if (!method.profile.emailVerified || email !== ADMIN_EMAIL) {
      throw new Error("This Google account is not authorized to administer this portfolio.");
    }

    return await ctx.db.insert("users", { email });
  },
});

export const onGoogleSignIn = internalMutation({
  args: {
    method: v.object({
      name: v.literal("google"),
      profile: vGoogleProfile,
    }),
    userId: v.id("users"),
  },
  returns: v.null(),
  handler: async (ctx, { method, userId }) => {
    const email = method.profile.email?.trim().toLowerCase();
    const user = await ctx.db.get("users", userId);
    if (
      !method.profile.emailVerified ||
      email !== ADMIN_EMAIL ||
      user?.email.trim().toLowerCase() !== ADMIN_EMAIL
    ) {
      throw new Error("This Google account is not authorized to administer this portfolio.");
    }

    return null;
  },
});
