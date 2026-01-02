import './App.css';
import UserProfile from './Components/UserProfile';



const userDetails=[{
  imageUrl:'https://assets.ccbp.in/frontend/react-js/esther-howard-img.png',
  name:'John Leo',
  role:'Software Developer'
},
{
  imageUrl:'https://assets.ccbp.in/frontend/react-js/esther-howard-img.png',
  name:'John Leo',
  role:'Software Developer'
},{
  imageUrl:'https://assets.ccbp.in/frontend/react-js/esther-howard-img.png',
  name:'John Leo',
  role:'Software Developer'
},{
  imageUrl:'https://assets.ccbp.in/frontend/react-js/esther-howard-img.png',
  name:'John Leo',
  role:'Software Developer'
},{
  imageUrl:'https://assets.ccbp.in/frontend/react-js/esther-howard-img.png',
  name:'John Leo',
  role:'Software Developer'
}]

function App() {
  return (
    <div className="App">
      <h1>Users List App</h1>
      {userDetails.map((eachItem)=>(
        <UserProfile userDetails={eachItem}/>
      ))}
    </div>
  );
}

export default App;
