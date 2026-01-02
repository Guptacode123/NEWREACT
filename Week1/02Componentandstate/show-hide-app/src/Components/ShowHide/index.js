import { Component } from 'react'
import './index.css'

class ShowHide extends Component{
    state={isHideFirst:true,isHideLast:true}
    onShowFirst = ()=>{
        this.setState(prevState=>({isHideFirst:!prevState.isHideFirst}))
       
    }
    onShowLast = ()=>{
        this.setState(prevState=>({isHideLast:!prevState.isHideLast}))
       
    }

    render(){
        const{isHideFirst,isHideLast}=this.state 
        
        return(
            <div>
                <div className='button-container'>
                <button type='button' onClick={this.onShowFirst}>Show/Hide Firstname</button>
                <button type='button' onClick={this.onShowLast}>Show/Hide Lastname</button>
                </div>
                <div className='button-container'>
                {!isHideFirst ? <div className='first-box'>Leo</div> : ''}
                {!isHideLast ? <div className='first-box'>Jolly</div>: ''}

                </div>
            </div>
        )
    }
}

export default ShowHide