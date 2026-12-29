import { NextResponse } from "next/server";
import { getServices } from "@/lib/services";
export async function GET() {
  return NextResponse.json(await getServices(), {
    headers: { "Cache-Control": "public, s-maxage=300" },
  });
}
