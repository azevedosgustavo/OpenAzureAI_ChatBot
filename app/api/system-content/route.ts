import { NextResponse } from "next/server";
import { readFileSync } from "fs";
import { join } from "path";

const fileName = process.env.SYSTEM_CONTENT_FILE || "default.txt";
export async function GET() {
  try {
    console.log(fileName);
    const filePath = join(process.cwd(), "data", "system_content", fileName);
    const content = readFileSync(filePath, "utf-8").trim();
    return NextResponse.json({ content });
  } catch (error) {
    return NextResponse.json({ error: "Erro ao carregar o arquivo" }, { status: 500 });
  }
}
