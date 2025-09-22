import mongoose from "mongoose"

const db_URI = process.env.DB_URL


export const connnectDB = async ( ) => {

    try{

        if(mongoose.connection.readyState === 1) return;
        
        await mongoose.connect(db_URI);
                
        console.log('database connected...');


    }catch(err)
    {
        console.log('db not connected');
        process.exit(1);
        
    }

}





