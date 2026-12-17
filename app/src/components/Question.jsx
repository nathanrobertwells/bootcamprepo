import films from '../data/films.json'
import questions from '../data/questions.json'

function Question() {

    //Start with question 1 from questions.json
    const question1 = questions.map(question => question.id === 1);

    const { id, text } = question1; 

    //Carry out the below only when question 1 is being displayed.
    if (id !== 1) {
        //Select all 'form' values and remove duplicates
        const form = [...new Set(films.map(film => film.form))];

        //Select two of the values and display them as buttons
        const [form1, form2] = form;

        //On button selection change the id to 2.
        
        

        //On button selection passes the selected value as a prop to SecondQuestion
        const handleFormSelection = (selectedForm) => {
            // Implementation for handling form selection
            };

        //On selection of a button change the question to question 2 with the if statement below. This will be done by changing the id of the question to 2 and displaying the text of question 2 from questions.json.
        
        return (
            <div className="question-container">
                <span className="eyebrow">Question {id} of 3</span>
                <h1 className="question">{text}</h1>
                <div className="answers">
                    <button className="btn" onClick={() => handleFormSelection(form1)}>
                        {form1}
                    </button>
                    <div className="button-gap"></div>
                    <button className="btn" onClick={() => handleFormSelection(form2)}>
                        {form2}
                    </button>
                </div>
            </div>
        );
    }
    if (id === 2) {
        return (
            <div className="question-container">
                <span className="eyebrow">Question {id} of 3</span>
                <h1 className="question">{text}</h1>
                <div className="answers">
                    <button className="btn" onClick={() => handleFormSelection(format1)}>
                        Digital and Mixed Media
                    </button>
                    <div className="button-gap"></div>
                    <button className="btn" onClick={() => handleFormSelection(format2)}>
                        Analog
                    </button>
                </div>
            </div>
        )
    }
    if (id === 3) {
        return (
            <div className="question-container">
                <span className="eyebrow">Question {id} of 3</span>
                <h1 className="question">{text}</h1>
                <div className="answers">
                    <button className="btn" onClick={() => handleFormSelection(genre1)}>
                        {genre1}
                    </button>
                    <div className="button-gap"></div>
                    <button className="btn" onClick={() => handleFormSelection(genre2)}>
                        {genre2}
                    </button>
                    <div className="button-gap"></div>
                    <button className="btn" onClick={() => handleFormSelection(genre3)}>
                        {genre3}
                    </button>
                </div>
            </div>
        )
    }    
}

export default Question;