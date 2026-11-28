import { query, mutation } from "./_generated/server";
import { v } from "convex/values";
import { requireAdmin } from "./adminAuth";
import schema from "./schema";

export const list = query({
  args: {},
  returns: v.array(schema.doc("socials")),
  handler: async (ctx) => {
    return await ctx.db
      .query("socials")
      .collect();
  },
});

export const upsert = mutation({
  args: {
    platform: v.string(),
    url: v.string(),
    icon: v.optional(v.string()),
    order: v.number(),
  },
  returns: v.null(),
  handler: async (ctx, args) => {
    await requireAdmin(ctx);
    const existing = await ctx.db.query("socials").collect();
    const found = existing.find((s) => s.platform === args.platform);
    if (found) {
      await ctx.db.patch(found._id, args);
    } else {
      await ctx.db.insert("socials", args);
    }
    return null;
  },
});

export const remove = mutation({
  args: { id: v.id("socials") },
  returns: v.null(),
  handler: async (ctx, { id }) => {
    await requireAdmin(ctx);
    await ctx.db.delete(id);
    return null;
  },
});
