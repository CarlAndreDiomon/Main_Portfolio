import { getAuthUserId } from "@convex-dev/auth/server";
import type { MutationCtx, QueryCtx } from "./_generated/server";

export const ADMIN_EMAIL = "dcarlandrerafols@gmail.com";

type AuthCtx = QueryCtx | MutationCtx;

export async function isCurrentUserAdmin(ctx: AuthCtx): Promise<boolean> {
  const userId = await getAuthUserId(ctx);
  if (userId === null) return false;

  const user = await ctx.db.get("users", userId);
  return user?.email.trim().toLowerCase() === ADMIN_EMAIL;
}

export async function requireAdmin(ctx: AuthCtx): Promise<void> {
  if (!(await isCurrentUserAdmin(ctx))) {
    throw new Error("Unauthorized");
  }
}
