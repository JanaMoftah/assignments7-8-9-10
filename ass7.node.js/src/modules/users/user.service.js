import UserModel from "../../models/user.model.js"


export const createsUser=async(req,res,next)=>
{
    const {name,email,password,role}=req.body
    try {
        const userExists=await UserModel.findOne({where:{email:email}})
        if(userExists)
        {
            res.status(409).json({message:"email already exists"})   
        }
        const user= UserModel.build({name,email,password,role})
        await user.save()
        res.status(201).json({message:"user added successfully"})
    } catch (error) {
        res.status(409).json({message:error.message,stack:error.stack})
    }
}


export const updateOrCreate=async(req,res,next)=>
{
    const {id}=req.params;
    const {name,email,password,role}=req.body
    try {
        const user=await UserModel.findByPk(id)
        if(user)
        {
            await user.update({name,email,password,role},{validate:false})
            res.status(201).json({message:"user created or updated successfully"})
        }
        else
        {
            const user=await UserModel.create({name,email,password,role})
            res.status(201).json({message:"user created or updated successfully"})
        }
    } catch (error) {
        res.status(409).json({message:error.message,stack:error.stack})
    }
}

export const getUserEmail=async(req,res,next)=>
{
    const {email}=req.query;
    try {
        const user=await UserModel.findOne({where:{email:email}})
        if(user)
        {
            res.status(201).json({user:user})
        }
        else
        {
            res.status(409).json({message:"no user found"})
        }
        
    } catch (error) {
        res.status(409).json({message:error.message,stack:error.stack})
    }
}

export const getUserId=async(req,res,next)=>
{
    const {id}=req.params;
    try {
        const user=await UserModel.findByPk(id,{attributes:{exclude:["role"]}})
        if(user)
        {
            res.status(201).json({user:user})
        }
        else
        {
            res.status(409).json({message:"no user found"})
        }
    } catch (error) {
        res.status(409).json({message:error.message,stack:error.stack})
    }
}