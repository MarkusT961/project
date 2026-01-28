import { Router, Request, Response, NextFunction } from "express";
import { Author, Authors } from "../models/author";
import { BadRequestException, NotFoundException } from "../errors/http-error";
import { ResponseHTTP } from "../const/http-response";

export const AuthorRoute = Router()

AuthorRoute.get('/', async (req: Request, res: Response, next: NextFunction) => {
    const { name } = req.query

    try {
        const author = await Authors.findOne({ name })
        author ? res.send(ResponseHTTP.OK(author)) : next(new NotFoundException('author not found'))

    } catch (err) {
        next(err)
    }

})


AuthorRoute.post('/', async (req: Request<any, any, Author>, res: Response, next: NextFunction) => {
    const author = req.body

    if (!author || !author.name) {
        next(new BadRequestException('Missing params'))
    }

    try {
        await Authors.insertOne(new Authors(author))
        res.send(ResponseHTTP.OK())
    } catch (err) {
        next(err)
    }

})