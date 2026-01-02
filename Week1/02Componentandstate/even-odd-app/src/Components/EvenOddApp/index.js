import { Component } from "react";
import "./index.css";

class EvenOddApp extends Component {
    state={count:0,text:'Even'}
    onIncrease = () => {
    const randomNumber = Math.floor(Math.random() * 101); // 0 to 100

    this.setState(prevState => {
      const newCount = prevState.count + randomNumber;

      return {
        count: newCount,
        text: newCount % 2 === 0 ? "Even" : "Odd",
      };
    });
  };
  
  render() {
    const{count,text}=this.state
    return (
      <div className="even-app">
        <h1 className="heading">Count {count}</h1>
        <p>Count is {text}</p>
        <button type="button" onClick={this.onIncrease}>Increment</button>
        <p className="description">
          *Increase By Random Number Between 0 to 100
        </p>
      </div>
    );
  }
}

export default EvenOddApp;
