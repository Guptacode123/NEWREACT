import './index.css'

const UserProfile = props => {
    const{userDetails}=props 
    const{imageUrl,name,role}=userDetails
  return (
    <div className="list-container">
    <img
      src={imageUrl}
      alt="profile-text"
    />
    <div className="list-container1">
        <p>{name}</p>
        <p className='user-role'>{role}</p>
    </div>
    </div>
  );
};

export default UserProfile;
