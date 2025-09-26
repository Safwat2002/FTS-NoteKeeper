
export default function Dialog({ onConfirm, onCancel }) {

    return (
        <div className='dialog'>
            <div className="dialog-content">
                <h2 className="title">Delete Note</h2>
                <h4>Are You Sure You Want To Delete This Note</h4>

                <div className="actions">
                    <button className="danger" onClick={onConfirm}>Confirm</button>
                    <button className="outlined" onClick={onCancel}>Cancel</button>
                </div>

            </div>
        </div>
    )
}
