const Searchprofile = (props) => {
  const { userDetailsFromList , deleteUser } = props

  const { uniqueNo,Name, Age, Village } = userDetailsFromList

  const onDelete = ()=>{
    
    deleteUser(uniqueNo)
  }

  return (
    <li>
      
      <div>User list from App.jsx</div>
      <h1>{Name}</h1>
      <p>{Age}</p>
      <p>{Village}</p>

      <div>
        <button className="delete-button" onClick={onDelete}>
        
           Delete
      </button>
      </div>
    </li>
  )
}

export default Searchprofile
