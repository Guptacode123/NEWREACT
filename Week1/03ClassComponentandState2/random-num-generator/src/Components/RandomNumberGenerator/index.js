import './index.css'
import { Component } from 'react'

class RandomNumberGenerator extends Component{
    state={random:0}
    onRandom=()=>{
        const randomNumber=Math.floor(Math.random() * 101);
        
        this.setState({random:randomNumber})
    }
    render(){
        const{random}=this.state
        return(
            <div className='Main-container'>
                <div className='box-container'>
                    <h2 className='heading'>Random Number</h2>
                    <p className='paragraph'>Generate a random number in the range of 0 to 100</p>
                    <button type='button' className='generate' onClick={this.onRandom}>Generate</button>
                    <p className='random-number'>{random}</p>
                </div>
            </div>
        )
    }
}

export default RandomNumberGenerator
