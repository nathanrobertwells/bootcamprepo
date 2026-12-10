import SiteHeader from './components/SiteHeader.jsx'

function App() {
  return (
    <>
    <SiteHeader />
    <Main>
        <div class="question-container">
            <span class="eyebrow">Question 1 of 3</span>
            <h1 class="question">What type of film interests you?</h1>
            <div class="answers">
                <button class="btn">Type 1</button>
                <div class="button-gap"></div>
                <button class="btn">Type 2</button>
            </div>
            <div class="button-container">
                <button class="btn close">Close</button>
            </div>
        </div>
    </Main>
    <footer>
        <span class="footer-text">Afterimage uses fictional teaching data. No Directors Notes assets are reproduced.</span>
    </footer>
    </>
  )
}

export default App;
