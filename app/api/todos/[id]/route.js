import { writeFile } from 'node:fs/promises';

// import { todo } from 'node:test';
import Todo from '@/models/todoModel';
import { connnectDB } from '@/lib/connectDB';
import { getLoggedInUser } from '@/lib/auth';


export async function GET(_, {params}) {
    await connnectDB();
    
    const user = await getLoggedInUser();
    
    if(user instanceof Response) return user;

    const {id} = await params;
    const todo = await Todo.findOne({_id:id, userId : user.id});
  
    if(todo) return Response.json(todo);
    
    
  return Response.json({error:"Todo not found"},{status:404}); 
      
}




export async function PUT(request,{params}){
  await connnectDB();

    const user = await getLoggedInUser();
    
    if(user instanceof Response) return user;

  const {id} = await params;
  const reqEditTodo = await request.json();
  
  
  const editedTodo = await Todo.updateMany({_id : id, userId : user.id},reqEditTodo,{new : true});
 
  
  return Response.json(editedTodo);


}




export async function DELETE(_,{params}){

  await connnectDB();

    const user = await getLoggedInUser();
    
    if(user instanceof Response) return user;

  const {id} = await params;

  await Todo.deleteOne({_id : id, userId : user.id});
  
  return new Response(null,{status:204});


}