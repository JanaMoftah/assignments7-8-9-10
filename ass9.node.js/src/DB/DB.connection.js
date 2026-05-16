import mongoose from "mongoose";



const check_connection=async()=>
{
    try {
        await mongoose.connect("mongodb://localhost:27017/AssMongoose",{serverSelectionTimeoutMS:5000})
        console.log(`DB Connected successfully`);
    } catch (error) {
        console.log(`DB Connected fail`,error);
    }
}


export default check_connection;