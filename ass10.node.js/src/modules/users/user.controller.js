import { Router } from "express";
import { Signin, Signup } from "./user.service.js";
const userRouter=Router();

userRouter.post("/signup",Signup)
userRouter.post("/signin",Signin)


export default userRouter;