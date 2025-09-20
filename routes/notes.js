import express from "express";
import { addNote, deleteNote, getNotes, updateNote } from "../controllers/notes.js";

const router = express.Router()

/**
 * @description get notes with pagination possible when set page & limit in the query part and with search ability by set query key in the query part of url
 * @route GET /api/notes?page=1&limit=10&query=searchtext
 * @access public
 * @return array of objects of type Note
 * @throws error when unexpected error occurs
 */
router.get("/", getNotes)

/**
 * @description Create New Note with title and content
 * @route POST /api/notes
 * @access public
 * @return object contains success message and nested object of type Note (the newly created Note)
 * @body {"title":"title value","content":"content value"}
 */
router.post("/", addNote)

/**
 * @description Update a Note depending on it's id
 * @route PUT /api/notes
 * @access public
 * @return object contains success message and nested object of type Note (the updated Note)
 * @body {"title":"title value","content":"content value"} // one or both
 */
router.put("/:id", updateNote)

/**
 * @description Delete a Note depending on it's id
 * @route DELETE /api/notes
 * @access public
 * @return object contains success message
 */
router.delete("/:id", deleteNote)


export default router;