import Note from "../models/Note.js";
import { errorHandler } from "../utils.js";

export const getNotes = async (req, res, next) => {
    const search = req.query.query
    const page = req.query.page
    const limit = req.query.limit

    try {
        let queryObj = {}

        if (search) {
            queryObj = {
                $or: [
                    { title: { $regex: search, $options: "i" } },
                    { content: { $regex: search, $options: "i" } }
                ]
            }
        }
        const query = Note.find(queryObj);

        if (page && limit) {
            const skip = (page - 1) * limit
            query.skip(skip).limit(limit);
        }

        const notes = await query.exec();
        res.status(200).json(notes)
    } catch (err) {
        errorHandler(err, next);
    }
}

export const addNote = async (req, res, next) => {
    const { title, content } = req.body;
    try {
        const result = new Note({ title, content })
        await result.save();
        res.status(201).json({ message: "Note Created Successfully", note: result })
    } catch (err) {
        errorHandler(err, next);
    }
}

export const updateNote = async (req, res, next) => {
    const noteId = req.params.id;
    const content = req.body?.content
    const title = req.body?.title

    try {
        const old = await Note.findById(noteId);

        const updatedNote = await Note.findByIdAndUpdate(noteId, {
            title: title ? title : old.title,
            content: content ? content : old.content
        }, { returnOriginal: false })

        res.status(200).json({ message: "Note Updated Successfully", updatedNote })
    } catch (err) {
        errorHandler(err, next);
    }
}


export const deleteNote = async (req, res, next) => {
    const noteId = req.params.id;
    try {
        await Note.findByIdAndDelete(noteId);
        res.status(200).json({ message: "Note Deleted Successfully", })
    } catch (err) {
        errorHandler(err);
    }
}