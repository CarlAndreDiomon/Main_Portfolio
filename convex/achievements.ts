import { query, mutation } from "./_generated/server";
import { v } from "convex/values";
import { requireAdmin } from "./adminAuth";
import schema from "./schema";

export const list = query({
  args: {},
  returns: v.array(schema.doc("achievements")),
  handler: async (ctx) => {
    return await ctx.db.query("achievements").collect();
  },
});

export const create = mutation({
  args: {
    title: v.string(),
    issuer: v.string(),
    description: v.optional(v.string()),
    date: v.string(),
    badgeUrl: v.optional(v.string()),
    credentialUrl: v.optional(v.string()),
    placement: v.optional(v.string()),
    category: v.string(),
    order: v.number(),
  },
  returns: v.id("achievements"),
  handler: async (ctx, args) => {
    await requireAdmin(ctx);
    return await ctx.db.insert("achievements", args);
  },
});

export const update = mutation({
  args: {
    id: v.id("achievements"),
    title: v.optional(v.string()),
    issuer: v.optional(v.string()),
    description: v.optional(v.string()),
    date: v.optional(v.string()),
    badgeUrl: v.optional(v.string()),
    credentialUrl: v.optional(v.string()),
    placement: v.optional(v.string()),
    category: v.optional(v.string()),
    order: v.optional(v.number()),
  },
  returns: v.null(),
  handler: async (ctx, { id, ...rest }) => {
    await requireAdmin(ctx);
    await ctx.db.patch(id, rest);
    return null;
  },
});

export const remove = mutation({
  args: { id: v.id("achievements") },
  returns: v.null(),
  handler: async (ctx, { id }) => {
    await requireAdmin(ctx);
    await ctx.db.delete(id);
    return null;
  },
});
