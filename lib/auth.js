import User from "@/models/userModel";
import { cookies } from "next/headers";
import crypto from "crypto";
import Session from "@/models/sessionModel";

export async function  getLoggedInUser(){

      const cookieStore = await cookies();
      const errorResponse = Response.json(
        { error: "plese login" },
        { status: 401 }
      );

      const cookie = cookieStore.get("userId")?.value;

      if (!cookie) {
        return errorResponse;
      }

      const sessionId = verifyCookie(cookie);

      if (!sessionId) {
        return errorResponse;
      }

      const session = await Session.findById(sessionId);

      if (!session) {
        return errorResponse;
      }

      const user = await User.findById(session.userId).select("-password -__v");

      if(!user)
      {
        return errorResponse;
      }
      
      return user;
     
}

export async function getUserSessionId(){

  const cookieStore = await cookies();
  const cookie = cookieStore.get("userId").value;
  return verifyCookie(cookie);
}

export function signCookie(cookie){

    const signature = crypto
      .createHmac("sha256", process.env.COOKIE_SECRET)
      .update(cookie)
      .digest("hex");

    return `${cookie}.${signature}`;
    //! for every userid it will generate unique signature with it
}

export function verifyCookie(signedCookie){

    
    const [cookie, browserCookieSignature] = signedCookie.split(".");
    const signature = signCookie(cookie).split(".")[1];

    if (signature !== browserCookieSignature) {
      return false;
    }
    return cookie;

}