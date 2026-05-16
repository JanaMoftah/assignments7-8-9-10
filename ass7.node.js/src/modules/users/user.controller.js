import { Router } from "express";
import { createsUser, getUserEmail, getUserId, updateOrCreate } from "./user.service.js";
const UserRouter=Router();


UserRouter.post("/signup",createsUser)
UserRouter.put("/:id",updateOrCreate)
UserRouter.get("/by_email",getUserEmail)
UserRouter.get("/:id",getUserId)

export default UserRouter