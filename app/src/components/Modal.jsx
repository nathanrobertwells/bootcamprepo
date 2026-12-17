import Question from './FirstQuestion.jsx'

function Modal() {
    return (

        <div className="modal">
        <Question />
        <div className="button-container">
                <button className="btn close">Close</button>
        </div>
        </div>
        
    );
}

export default Modal;