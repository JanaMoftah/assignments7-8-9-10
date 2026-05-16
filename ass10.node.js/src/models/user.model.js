import mongoose from "mongoose";
import { GenderEnum, ProviderEnum } from "../common/Enum/user.enum.js";



const userSchema=new mongoose.Schema({
    firstName:{
        type:String,
        required:true,
        minLength:[3,'FirstName must be Greater than or equal 3 character'],
        maxLength:[15,'FirstName must be less than or equal 15 character'],
        trim:true
    },
    lastName:{
        type:String,
        required:true,
        minLength:[3,'lastName must be Greater than or equal 3 character'],
        maxLength:[15,'lastName must be less than or equal 15 character'],
        trim:true
    },
    email:{
        type:String,
        required:true,
        unique:true,
        lowercase:true,
        trim:true
    },
    password:{
        type:String,
        required:true,
        trim:true
    },
    age:{
        type:Number,
        min:[18,"age must be Greater than or equal 18 "],
        max:[60,"age must be less than or equal 60 "]
    },
    gender:{
        type:String,
        enum:Object.values(GenderEnum),
        default:GenderEnum.male
    },
    profilePicture:String,
    confirmed:Boolean,
    provider:{
        type:String,
        enum:Object.values(ProviderEnum),
        default:ProviderEnum.system
    }
},{
    timestamps:true,
    strictQuery:true,
    toJSON:{
        virtuals:true
    }
})


userSchema.virtual("userName").get(function()
{
    return this.firstName+" "+this.lastName;
}).set(function(v)
{
    this.firstName=v.split(" ")[0]
    this.lastName=v.split(" ")[1]
})

const userModel=mongoose.models.user || mongoose.model("user",userSchema)


export default userModel;