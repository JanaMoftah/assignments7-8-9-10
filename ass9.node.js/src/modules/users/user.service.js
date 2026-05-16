import userModel from "../../models/user.model.js"
import bcrypt from "bcrypt";
import CryptoJS from "crypto-js";
import jwt from "jsonwebtoken";


export const signup=async(req,res,next)=>
{
    const {name,email,password,phone,age}=req.body
    try {
        const userExist=await userModel.findOne({email:email})
        if(userExist)
        {
            return res.status(409).json({message:"Email already exists"})
        }
        else
        {
            const passwordHash=bcrypt.hashSync(password,10);
            const encryptedPhone = CryptoJS.AES.encrypt(
            phone,
            "secretKey"
            ).toString();
            const user =await userModel.create({name,email,password:passwordHash,phone:encryptedPhone,age})
            return res.status(201).json({message:"user added successfully"})
        }
    } catch (error) {
        return res.status(409).json({message:error.message,stack:error.stack})
    }
}

export const login=async(req,res,next)=>
{
    const {email,password}=req.body
    try {
        const user=await userModel.findOne({email:email})
        if(!user)
        {
            return res.status(409).json({message:"invalid email or password"})
        }
        const isPasswordValid = bcrypt.compareSync(password, user.password);
        if (!isPasswordValid)
        {
            return res.status(401).json({ message: "Invalid email or password" });
        }
        else
        {
            const token = jwt.sign({ userId: user._id }, "secretKey",{ expiresIn: "1h" });
            return res.status(201).json({message:"Login successful",token})
        }
    } catch (error) {
        return res.status(409).json({message:error.message,stack:error.stack})
    }
}
export const updateUser=async(req,res,next)=>
{
    const {name,email,phone,age}=req.body
    try {
         const authHeader = req.headers.authorization;
        if(!authHeader)
        {
            return res.status(401).json({ message: "No token provided" });
        }
        const token = authHeader.split(" ")[1]; 
        const decoded = jwt.verify(token, "secretKey"); 
        const userId = decoded.userId;
        const user=await userModel.findById(userId);
        if(!user)
        {
            return res.status(409).json({message:"user not found"})
        }
        else
        {
            if(email && email !== user.email)
            {
                const emailExit=await userModel.findOne({email});
                if(emailExit)
                {
                     return res.status(409).json({ message: "Email already exists" });
                }
                else
                {
                    user.email=email
                }
            }
            if(name)user.name=name;
                if(age)user.age=age;
                if(phone)
                {
                    user.phone = CryptoJS.AES.encrypt(phone, "secretKey").toString();
                }
                await user.save();
                res.status(201).json({message:"user updated"})

        }
    } catch (error) {
        return res.status(409).json({message:error.message,stack:error.stack})
    }
}

export const deleteUser=async(req,res,next)=>
{
    try {
         const authHeader = req.headers.authorization;
        if (!authHeader) {
            return res.status(401).json({ message: "No token provided" });
        }

        const token = authHeader.split(" ")[1];
        const decoded = jwt.verify(token, "secretKey");
        const userId = decoded.userId;

        const deletedUser = await userModel.findByIdAndDelete(userId);

        if (!deletedUser) {
            return res.status(404).json({ message: "User not found" });
        }

        res.status(200).json({ message: "User deleted " });
    } catch (error) {
        return res.status(409).json({message:error.message,stack:error.stack})
    }
}
export const findUser=async(req,res,next)=>
{
    try {
         const authHeader = req.headers.authorization;
        if (!authHeader) {
            return res.status(401).json({ message: "No token provided" });
        }

        const token = authHeader.split(" ")[1];
        const decoded = jwt.verify(token, "secretKey");
        const userId = decoded.userId;


        const user=await userModel.findById(userId)

        res.status(200).json(user);
    } catch (error) {
        return res.status(409).json({message:error.message,stack:error.stack})
    }
}

