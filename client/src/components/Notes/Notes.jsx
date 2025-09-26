import { useCallback, useEffect, useRef, useState } from 'react'
import './notes.css'
import Note from '../Note/Note';
import { ApiService } from '../../api/ApiService';
import Dialog from '../Dialog/Dialog';
import AddNote from '../AddNote/AddNote';
import { useFetch } from '../../hooks/useFetch';

export default function Notes() {

    const [query, setQuery] = useState("")
    const [notes, error, loading, setNotes] = useFetch(`/api/notes?query=${query}`);

    const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
    const [showAddNote, setShowAddNote] = useState(false)
    const [toBeDeletedId, setToBeDeletedId] = useState(null);
    const [toBeUpdated, setToBeUpdated] = useState(null);
    const timer = useRef(null);

    const handleDeleteNote = (id) => {
        setShowDeleteConfirm(true);
        setToBeDeletedId(id);
    }

    const deleteNote = async (id) => {
        try {
            await ApiService.delete(`/api/notes/${id}`)
            setNotes(prev => prev.filter(note => note._id != id))

        } catch (err) {
            alert("Something Went Wrong", err)
        } finally {
            setShowDeleteConfirm(false);
        }
    }

    useEffect(()=>{
        console.log(toBeUpdated)
    }, [toBeUpdated])

    return (
        <div className='notes'>

            <div className="top search">
                <input type="text" placeholder='Search Notes ...' onChange={(e) => setQuery(e.target.value)} />
                <button className='success' onClick={() => setShowAddNote(true)}>Add Note</button>
            </div>

            {showAddNote && <AddNote onCancel={() => setShowAddNote(false)} setNotes={setNotes} />}
            {toBeUpdated && <AddNote onCancel={() => setToBeUpdated(null)} setNotes={setNotes} noteInfo={toBeUpdated} />}

            {showDeleteConfirm && <Dialog onCancel={() => setShowDeleteConfirm(false)} onConfirm={() => deleteNote(toBeDeletedId)} />}

            {error && <div>Error Fetching Notes</div>}
            {
                loading ? <div>Loading... </div> : (
                    (

                        <div className="notes-container">
                            {
                                notes.map(note => <Note key={note._id} note={note} setNotes={setNotes} handleDeleteNote={handleDeleteNote} onClick={()=>setToBeUpdated(note)} />)
                            }
                        </div>
                    )
                )
            }
        </div>
    )
}
