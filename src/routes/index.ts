import { Router } from "express";
import { AuthorRoute } from "./author";

export const router = Router() 

router.use('/author', AuthorRoute)