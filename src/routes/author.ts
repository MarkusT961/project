import { Router, Request, Response, NextFunction } from "express";
import { Author, Authors } from "../models/author";

export const AuthorRoute = Router()

AuthorRoute.get('/', async (req: Request, res: Response, next: NextFunction) => {
    const { name } = req.query

    try {
        const author = await Authors.findOne({name})
        author ? res.send(author) : res.send("NOT FOUND")

    } catch(err) {
        next(err) 
    }

})


AuthorRoute.post('/', async (req: Request<any,any,Author>, res: Response, next: NextFunction) => {
    const author = req.body

    if(!author) {
        res.send("Missing Body")
    }

    try {
        await Authors.insertOne(new Authors(author))
        res.send("SUCC")
    } catch (err)
    {
        next(err)
    }

})