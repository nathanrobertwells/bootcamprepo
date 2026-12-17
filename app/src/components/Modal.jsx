import FirstQuestion from './FirstQuestion.jsx'

function Modal() {
    return (

        <div className="modal">
        <FirstQuestion />
        <div className="button-container">
                <button className="btn close">Close</button>
        </div>
        </div>
        
    );
}

export default Modal;