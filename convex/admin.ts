import { query } from "./_generated/server";
import { v } from "convex/values";
import { isCurrentUserAdmin } from "./adminAuth";

export const isAdmin = query({
  args: {},
  returns: v.boolean(),
  handler: async (ctx) => {
    return await isCurrentUserAdmin(ctx);
  },
});
