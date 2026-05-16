import { Router } from "express";
import {  deleteUser, findUser, login, signup, updateUser } from "./user.service.js";

const userRouter=Router();

userRouter.post("/signup",signup)
userRouter.post("/login",login)
userRouter.patch("/",updateUser);
userRouter.delete("/",deleteUser);
userRouter.get("/",findUser);

export default userRouter;