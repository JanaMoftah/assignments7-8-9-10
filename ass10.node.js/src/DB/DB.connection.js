import mongoose from "mongoose";


const check_Connection=async()=>
{
    try {
        await mongoose.connect("mongodb://localhost:27017/Sarahaa_App",{serverSelectionTimeoutMS:5000})
        console.log(`DB connected Successfully`);
    } catch (error) {
        console.log(`DB connected fail`,error);
    }
}

export default check_Connection;