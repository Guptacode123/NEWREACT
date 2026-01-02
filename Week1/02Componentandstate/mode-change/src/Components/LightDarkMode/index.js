import { Component } from 'react';
import './index.css'

class LightDarkMode extends Component{
    state={isDarkMode :true}
 
    changeMode=()=>{
       this.setState(prevState=>({isDarkMode:!prevState.isDarkMode}))
    }
    
    render(){
        const{isDarkMode}=this.state 
        return(
            <div className={`container ${isDarkMode ? 'dark' : 'light'}`}>
                <h2 className={`heading ${isDarkMode ? 'dark1' : 'light1'}`}>Click to Change Mode</h2>
                {isDarkMode ? <button className='' onClick={this.changeMode}>Light Mode</button> :
                 <button className='' onClick={this.changeMode}>Dark Mode</button>}
            </div>
        )
    }
}

export default LightDarkMode