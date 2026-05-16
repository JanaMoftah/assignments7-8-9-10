import { MongoClient } from "mongodb";

const client=new MongoClient("mongodb://localhost:27017/");

export const db =client.db("MongoApp2")


export const check_connection=async()=>
{
    try {
        await client.connect();
        console.log(`DB connected successfully`);
    } catch (error) {
        console.log(`DB failed connected `,error);
    }
}