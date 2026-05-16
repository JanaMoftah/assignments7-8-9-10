import { ProviderEnum } from "../../common/Enum/user.enum.js"
import { successResponse } from "../../common/utils/RessponseSuccessfully.js"
import * as db_service  from "../../DB/db.service.js"
import userModel from "../../models/user.model.js"



export const Signup=async(req,res,next)=>
{
const {userName,email,password,age,gender}=req.body
    
    if(await db_service.findOne({
        model:userModel,
        filter:{email:email}}
    ))
    {
        throw new Error("user already exist")
    }
    else
    {
        const user=await db_service.createUser({
            model:userModel,
            data:{userName,email,password,age,gender}
        })
        successResponse({res,status:201,message:"done created ❤️",data:user})
    }
}



export const Signin=async(req,res,next)=>
{
    const {email,password}=req.body
    
        const userExist=await db_service.findOne({
            model:userModel,
            filter:{email:email,provider:ProviderEnum.system}
        })
        if(!userExist)
        {
            throw new Error("user not exist");
        }
        else
        {
            if(userExist.password!==password)
            {
                throw new Error("Invalid password");
            }
            else
            {
                successResponse({res,status:201,data:userExist})
            }
        }

}
