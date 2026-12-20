import { readFile } from "node:fs/promises";
import { join } from "node:path";
import type { NextRequest } from "next/server";

export async function GET(request: NextRequest, { params }: { params: Promise<{ file: string }> }) {
  const { file } = await params;
  if (file !== "cv.pdf" && file !== "resume.pdf") {
    return new Response(null, { status: 404 });
  }

  const pdf = await readFile(join(process.cwd(), "data", "resume-cv", file));
  const disposition = request.nextUrl.searchParams.has("download") ? "attachment" : "inline";
  return new Response(pdf, {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `${disposition}; filename="Asnawee-Ezor-${file}"`,
    },
  });
}
