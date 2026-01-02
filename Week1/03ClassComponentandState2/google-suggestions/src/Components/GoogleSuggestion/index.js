import './index.css'
import { Component} from 'react' 
import GoogleSearchItem from '../GoogleSearchItem'

class GoogleSuggestion extends Component{
    state={searchInput:''}
    

    ArrowSearch=(suggestion)=>{
        this.setState({searchInput:suggestion})
    }

    render(){
        const{searchInput}=this.state
        const{suggestionsList}=this.props
        const searchResults=suggestionsList.filter((eachSuggestion)=>
            eachSuggestion.suggestion.toLowerCase().includes(searchInput.toLowerCase())
        )
        return(
            <div className="app-container">
                <img src="https://assets.ccbp.in/frontend/react-js/google-logo.png" alt="google logo" className='google-logo'/>
                <div >
                    <div className='search-container'>
                    <img src="https://assets.ccbp.in/frontend/react-js/google-search-icon.png" alt="search-icon" className='search-icon'/>
                    <input type="search" className="search-input" placeholder={searchInput} onChange={(event)=>this.setState({searchInput:event.target.value})}/>
                </div>
                <ul className='suggestion-list'>
                    {searchResults.map(eachSuggestion=>(
                        <GoogleSearchItem suggestionDetails={eachSuggestion} key={eachSuggestion.id} ArrowSearch={this.ArrowSearch}/>
                    ))}
                </ul>
                </div>
               
            </div>
        )
    }
}

export default GoogleSuggestion
