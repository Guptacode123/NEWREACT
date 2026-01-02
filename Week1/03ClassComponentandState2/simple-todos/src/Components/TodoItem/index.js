import './index.css'


const TodoItem = (props) =>{
    const{todo,deleteUser}=props
    const{title,id}=todo
    const onDeleteClick=()=>{
        deleteUser(id)
    }
    return(
        <li className='todo-item'>
            <p className='todo-text'>{title}</p>
            <button type="button" className='delete-btn' onClick={onDeleteClick}>Delete</button>
        </li>
    )
}

export default TodoItem 