function Question() {
    return (

        <div className="question-container">
            <span className="eyebrow">Question 1 of 3</span>
            <h1 className="question">What type of film interests you?</h1>
            <div className="answers">
                <button className="btn">Type 1</button>
                <div className="button-gap"></div>
                <button className="btn">Type 2</button>
            </div>
            <div className="button-container">
                <button className="btn close">Close</button>
            </div>
        </div>
        
    );
}

export default Question;