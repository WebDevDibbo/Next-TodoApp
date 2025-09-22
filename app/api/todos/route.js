
import { connnectDB } from '@/lib/connectDB';
import Todo from '@/models/todoModel'
import { getLoggedInUser } from "@/lib/auth";


// export function GET() {
//     console.log("Running GET route handler");;
//     return new Response(JSON.stringify(todos),
//     { headers : {
//         'Content-Type' : 'application/json'
//         // 'Content-Type' : 'text/plain'
//         } ,
//         // status : 200  ,
//         // statusText : "Ok got it"
//     }
// )
//   // return Response.json(todos) it by default set json.strigify and send headers
      
// }

export async function GET(request) {

  await connnectDB();

  const user = await getLoggedInUser();
  

  if(user instanceof Response)
  {
    return user;
  }
  const alltodos = await Todo.find({userId : user.id});

 
  return Response.json(alltodos?.map(({id,text,completed})=>({id,text,completed})));

   // console.log(request.headers.get("cookie"));

  // const response = new Response(JSON.stringify([]),{
  //    httponly  is safe for xss
  //   headers : {
  //     "Set-Cookie" : "userId=1234;path=/;httpOnly"
  //   }
  // })
  // return response
}


export async function POST(request){

  await connnectDB();

  const user = await getLoggedInUser();
  

  if(user instanceof Response)
  {
    return user;
  }

  const todo = await request.json();

  const {id,text,completed} = await Todo.create({
    text : todo.text, userId : user.id,
  })

  return Response.json({id,text,completed},{status : 201});
  
}