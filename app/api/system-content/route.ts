import { NextResponse } from "next/server";
import { readFileSync } from "fs";
import { join } from "path";

const fileName = process.env.SYSTEM_CONTENT_FILE || "default.txt";
export async function GET() {
  try {
    const filePath = join(process.cwd(), "data", "system_content", fileName);
    const content = readFileSync(filePath, "utf-8").trim();
    return NextResponse.json({ content });
  } catch (error) {
    return NextResponse.json({ error: error }, { status: 500 });
  }
}
