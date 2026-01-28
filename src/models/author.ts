import mongoose from "mongoose";

export interface Author {
    name: string,
    books: string[]
}

const AuthorSchema = new mongoose.Schema({
    name: String,
    books: Array<String>
})

export const Authors = mongoose.model('Authors', AuthorSchema)
