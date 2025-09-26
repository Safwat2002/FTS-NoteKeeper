import { useState } from 'react'
import { ApiService } from '../../api/ApiService';

export default function AddNote({ onCancel, setNotes, noteInfo }) {

    const [note, setNote] = useState(noteInfo ? noteInfo : {
        title: "",
        content: ""
    })
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setNote(prev => ({ ...prev, [e.target.name]: e.target.value }))
    }

    const handleAdd = async () => {
        try {
            const res = await ApiService.post('/api/notes', note)
            setNotes(prev => [...prev, res.note])
            alert(res?.message)
            onCancel();
        } catch (err) {
            alert("Something Went Wrong")
        } finally {
            setLoading(false)
        }
    }

    const handleUpdate = async () => {
        try {
            const res = await ApiService.put(`/api/notes/${noteInfo._id}`, note)
            setNotes(prev => prev.map(item => item._id == noteInfo._id ? res.updatedNote : item))
            alert(res?.message)
            onCancel();
        } catch (err) {
            alert("Something Went Wrong")
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className='dialog'>
            <div className="dialog-content">
                <h3 className="title">{noteInfo ? "Update" : "Add"} Note</h3>

                <input type="text" name='title' value={note.title} placeholder='Title' onChange={handleChange} />
                <input type='text' name='content' value={note.content} placeholder='Note Content' onChange={handleChange} />

                <div className="actions">
                    <button className="success" onClick={noteInfo ? handleUpdate : handleAdd} disabled={loading}>{noteInfo ? "Update" : "Add"}</button>
                    <button className='outlined' onClick={onCancel}>Cancel</button>
                </div>
            </div>

        </div>
    )
}
