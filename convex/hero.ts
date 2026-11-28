import { query, mutation } from "./_generated/server";
import { v } from "convex/values";
import schema from "./schema";

export const get = query({
  args: {},
  returns: v.union(
    schema.doc("hero").extend({ avatarImageUrl: v.union(v.string(), v.null()) }),
    v.null()
  ),
  handler: async (ctx) => {
    const hero = await ctx.db.query("hero").first();
    if (!hero) return null;

    return {
      ...hero,
      avatarImageUrl: hero.avatarStorageId
        ? await ctx.storage.getUrl(hero.avatarStorageId)
        : null,
    };
  },
});

export const generateUploadUrl = mutation({
  args: {},
  returns: v.string(),
  handler: async (ctx) => {
    return await ctx.storage.generateUploadUrl();
  },
});

export const upsert = mutation({
  args: {
    name: v.string(),
    title: v.string(),
    tagline: v.string(),
    bio: v.string(),
    avatarUrl: v.optional(v.string()),
    avatarStorageId: v.optional(v.union(v.id("_storage"), v.null())),
    resumeUrl: v.optional(v.string()),
    location: v.optional(v.string()),
    email: v.optional(v.string()),
  },
  returns: v.null(),
  handler: async (ctx, args) => {
    const { avatarStorageId, ...profile } = args;
    const existing = await ctx.db.query("hero").first();
    if (existing) {
      const nextAvatarStorageId =
        avatarStorageId === undefined
          ? existing.avatarStorageId
          : avatarStorageId ?? undefined;

      if (
        existing.avatarStorageId &&
        existing.avatarStorageId !== nextAvatarStorageId
      ) {
        await ctx.storage.delete(existing.avatarStorageId);
      }

      await ctx.db.patch(existing._id, {
        ...profile,
        ...(avatarStorageId === undefined
          ? {}
          : {
              avatarStorageId: nextAvatarStorageId,
              avatarUrl: nextAvatarStorageId ? undefined : profile.avatarUrl,
            }),
      });
    } else {
      await ctx.db.insert("hero", {
        ...profile,
        ...(avatarStorageId ? { avatarStorageId } : {}),
      });
    }
    return null;
  },
});
