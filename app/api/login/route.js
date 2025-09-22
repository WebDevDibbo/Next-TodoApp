import { signCookie } from "@/lib/auth";
import { connnectDB } from "@/lib/connectDB";
import Session from "@/models/sessionModel";
import User from "@/models/userModel";
import { cookies } from "next/headers";
import bcrypt from 'bcrypt'


// createHMac is used for signing cookies and also need a secret key

export async function POST(request){
    await connnectDB();

    const cookieStore = await cookies();

    const {email,password} = await request.json();

    try{
        console.log('hell')
        const user = await User.findOne({email});
        console.log('user',user)
        if(!user)
        {
            return Response.json({error : 'Invalid Credentials'},{
                status : 400
            })
        }
            
        const isValid = await bcrypt.compare(password,user.password);
        if(!isValid)
        {
            return Response.json({error : 'Invalid Credentials'},{
                status : 400
            })
        }
        
    //    const userSession =  await Session.find({userId : user.id});
        
    //    if(userSession.length >= 2)
    //    {
    //         // await Session.findByIdAndDelete({_id : userSession[0]._id});
            
    //         return Response.json({error: "Device limit exceeded. All previous sessions removed. Logged in on this device."},{status : 403})
    //    }
        const session = await Session.create({userId : user._id});
        
        cookieStore.set("userId",signCookie(session.id),{
            httpOnly : true,
            maxAge : 60 * 60 * 24
        })

        return Response.json({name : user.name, email : user.email},{
            status : 200
        })
    }
    catch(err)
    {
        if(err.code === 11000)
        {
            return Response.json({error : "email already exists"},{
                status : 409
            })
        }
        else{
            return Response.json({error : "something went wrong"},{
                status : 500
            })
        }
    }
}