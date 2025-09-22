import { getLoggedInUser } from "@/lib/auth";
import { connnectDB } from "@/lib/connectDB";

export async function GET(){
    await connnectDB();

    const user = await getLoggedInUser();
    if(user instanceof Response)
    {
        return user;
    }
    return Response.json(user);
}