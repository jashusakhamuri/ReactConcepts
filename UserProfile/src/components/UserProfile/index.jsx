/*
Child Component

Receives data from Parent
using Props.
*/

const UserProfile = (props) => {

  /*
  props =

  {
      userDetails : {
          uniqueNo:1,
          imageUrl:...,
          name:"Jaswanth",
          role:"Software Associate"
      }
  }
  */

  const { userDetails } = props

  /*
  Object Destructuring

  Instead of

  userDetails.name

  userDetails.role

  userDetails.imageUrl

  we extract them.
  */

  const { imageUrl, name, role } = userDetails

  return (

    <li className="user-card">

      {/* Image */}
      <img
        src={imageUrl}
        className="avatar"
        alt={name}
      />

      <div>

        <h2
  style={{
    color: '#1f2937',
    fontSize: '24px',
    fontWeight: 'bold',
    margin: '0',
    fontFamily: 'Arial',
    textAlign: 'center'
  }}
>
  {name}
</h2>

        <p>{role}</p>

      </div>

    </li>

  )

}

export default UserProfile