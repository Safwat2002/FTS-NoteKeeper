import './note.css'

export default function Note({ note: { _id: id, title, content, createdAt }, handleDeleteNote, onClick }) {

const handleDelete = (e) => {
  e.stopPropagation()
  handleDeleteNote(id);
}
  return (
    <div className='note' onClick={onClick}>
      <h3>Note ID: <span className='id'>{id}</span></h3>
      <h3>{title}</h3>
      <p>{content}</p>
      <h4>Created At: <span>{new Date(createdAt).toLocaleString()}</span></h4>
      <button onClick={handleDelete}>Delete</button>
    </div>
  )
}
