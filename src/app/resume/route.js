import { NextResponse } from "next/server";

export function GET(request) {
  return NextResponse.redirect(
    new URL("/Safwen_Cherif_CV.pdf", request.url)
  );
}
