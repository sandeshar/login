import { Router } from "express"
import { signup } from "../controller/signup.js";

const signupRouter = Router();

signupRouter.post("/", signup);
export default signupRouter;