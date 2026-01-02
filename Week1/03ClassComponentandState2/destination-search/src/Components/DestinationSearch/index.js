import { Component } from "react";
import "./index.css";
import DestinationItem from "../DestinationItem"

class DestinationSearch extends Component {
  state={searchInput:""}
  render() {
    const{destinationsList}=this.props
    const{searchInput}=this.state
    const searchResults=destinationsList.filter((eachDestination)=>{
      eachDestination.name.toLowerCase().includes(searchInput.toLowerCase())
    })
    return (
      <div className="container">
        <h1 className="heading">Destination Search</h1>
        <div className="search-container">
          <input type="search" placeholder="search" className="search" value={searchInput} onChange={(event)=>this.setState({searchInput:event.target.value})}/>
           <img
              src="https://assets.ccbp.in/frontend/react-js/destinations-search-icon-img.png"
              alt="search icon"
              className="search-icon" 
            />
        </div>
        <ul className="destinations-list">
          {searchResults.map((eachDestination)=>
            (<DestinationItem key={eachDestination.id} destinationDetails={eachDestination}/>)
          )}
        </ul>
      </div>
    );
  }
}

export default DestinationSearch
