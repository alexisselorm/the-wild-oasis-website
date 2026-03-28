import { NextResponse } from "next/server";

// export function middleware(request) {
//   // Example: Log the request method and URL
//   console.log(`Received ${request.method} request for ${request.url}`);

//   return NextResponse.redirect(new URL("/about", request.url));
// }

import { auth } from "@/app/_lib/auth";

export const middleware = auth

export const config = {
  matcher: [
    "/account",
    "/cabins"

  ]
}