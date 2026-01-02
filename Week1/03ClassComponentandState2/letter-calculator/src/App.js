import './App.css';


function App() {
  return (
    <div className="letter-container">
        <div className="letter-calculator-card">
            <h1 className="heading">Calculate the letter You Enter</h1>
            <label htmlFor="letterInput" className="label-text">Enter the phrase</label>
            <input type="text" id="letterInput" className="input-box" placeholder="Enter the phrase"/>
            <button className="letter-count-text">No. of letters: 0</button>
        </div>
        <img src="https://assets.ccbp.in/frontend/react-js/stop-watch-with-calculator-img.png" alt="clock-img" className="letter-img"/>
    </div>
  );
}

export default App;
