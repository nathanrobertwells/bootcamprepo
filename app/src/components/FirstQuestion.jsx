import films from '../data/films.json'

function FirstQuestion() {

    //Select all 'form' values and remove duplicates
    const form = [...new Set(films.map(film => film.form))];

    //Select two of the values and display them as buttons
    const [form1, form2] = form;

    //On button selection, changes FirstQuestion to SecondQuestion inside Modal and passes the selected value as a prop to SecondQuestion
    const handleFormSelection = (selectedForm) => {
        // Implementation for handling form selection
    };

    return (

        <div className="question-container">
            <span className="eyebrow">Question 1 of 3</span>
            <h1 className="question">What type of film interests you?</h1>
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

export default FirstQuestion;