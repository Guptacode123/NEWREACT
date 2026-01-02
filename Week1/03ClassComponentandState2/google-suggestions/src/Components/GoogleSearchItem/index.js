import './index.css'

const GoogleSearchItem=(props)=>{
    const{suggestionDetails,ArrowSearch}=props
    const {suggestion}=suggestionDetails
    const OnArrow=()=>{
        ArrowSearch(suggestion)
    }

    return(
        <li className='list-item'>
            <p>{suggestion}</p>
            <button type="button" className='arrow-button' onClick={OnArrow} >
            <img  src="https://assets.ccbp.in/frontend/react-js/diagonal-arrow-left-up.png" alt="arrow" className='arrow-img'/>
            </button>
        </li>
    )
}


export default GoogleSearchItem