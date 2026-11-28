import { ConvexHttpClient } from "convex/browser";
import { api } from "../../../convex/_generated/api";

export async function GET() {
  const convexUrl = process.env.NEXT_PUBLIC_CONVEX_URL;
  if (!convexUrl) {
    return new Response("CV downloads are not configured.", { status: 503 });
  }

  const convex = new ConvexHttpClient(convexUrl);
  const hero = await convex.query(api.hero.get, {});
  if (!hero?.resumeFileUrl) {
    return new Response("No uploaded CV is available.", { status: 404 });
  }

  const fileResponse = await fetch(hero.resumeFileUrl, { cache: "no-store" });
  if (!fileResponse.ok || !fileResponse.body) {
    return new Response("Unable to retrieve the CV file.", { status: 502 });
  }

  return new Response(fileResponse.body, {
    headers: {
      "Cache-Control": "private, no-store",
      "Content-Disposition": 'attachment; filename="CV.pdf"',
      "Content-Type": "application/pdf",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
