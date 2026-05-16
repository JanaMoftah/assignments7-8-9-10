import { Sequelize } from "sequelize";
export const sequelize=new Sequelize("user_post","root","root",
    {
        host:"127.0.0.1",
        port:3307,
        dialect:"mysql"
    }
)




export const check_connectionDB=async()=>
{
    try {
        await sequelize.authenticate();
        console.log(`DB connected successfully`);
        
    } catch (error) {
        console.log(`failed connected DB`)
    }
}


export const check_sync=async()=>
{
    try {
        await sequelize.sync({alter:false,force:false});
        console.log(`DB sync successfully`);
        
    } catch (error) {
        console.log(`failed sync DB`)
    }
}