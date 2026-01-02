import "./index.css";
import { Component } from "react";

class FruitCounter extends Component {
  state = { Mcount: 0 ,Bcount:0};
  onMCount = () => { 
    this.setState(prevState =>({Mcount:prevState.Mcount+1}))
  };
  onBCount = () => { 
    this.setState(prevState =>({Bcount:prevState.Bcount+1}))
  };
  render() {
    const { Mcount,Bcount } = this.state;

    return (
      <div className="Card-container">
        <h1>Bob ate {Mcount} Mangoes {Bcount} Bananas</h1>
        <div className="fruit-button">
          <div className="Mango-container">
            <img
              src="https://assets.ccbp.in/frontend/react-js/mango-img.png "
              alt="mango-imge"
            />
            <button className="button" onClick={this.onMCount}>
              Eat Mango
            </button>
          </div>
          <div className="Mango-container">
            <img
              src="https://assets.ccbp.in/frontend/react-js/banana-img.png"
              alt="mango-imge"
            />
            <button className="button" onClick={this.onBCount}>Eat Banana</button>
          </div>
        </div>
      </div>
    );
  }
}

export default FruitCounter;
