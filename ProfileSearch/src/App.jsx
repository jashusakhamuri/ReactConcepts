import Searchprofile from './Component/ProfileSearch'
import { Component } from 'react'   // ✅ Correct import

// Sample user data
const UserProfileDetails = [
  {
    uniqueNo: 1,
    Name: "Jaswanth",
    Age: 22,
    Village: "AP"
  },
  {
    uniqueNo: 2,
    Name: "Banti",
    Age: 18,
    Village: "Gun"
  }
]

class App extends Component {
  // ✅ State must use object syntax
  state = {
    searchInput: "",                // input value for search box
    UserProfileDetailsCopy: UserProfileDetails // copy of user list
  }

  // ✅ Event handler for search input
  onChangeSearchInput = (event) => {
    this.setState({
      searchInput: event.target.value  // update state with typed value
    })
  }

  // ✅ Delete user by uniqueNo
  deleteUser = (uniqueNo) => {
    const { UserProfileDetailsCopy } = this.state
    const filterUserData = UserProfileDetailsCopy.filter(
      each => each.uniqueNo !== uniqueNo
    )
    this.setState({
      UserProfileDetailsCopy: filterUserData
    })
  }

  // ✅ Render method must be inside the class
  render() {
    const { searchInput, UserProfileDetailsCopy } = this.state

    // Filter users based on search input
    const searchResults = UserProfileDetailsCopy.filter(eachUser =>
      eachUser.Name.toLowerCase().includes(searchInput.toLowerCase())
    )

    return (
      <div className="app-container">
        <h1 className="title">Users List</h1>

        {/* Controlled input for search */}
        <input
          type="search"
          onChange={this.onChangeSearchInput}
          value={searchInput}
        />

        {/* Render filtered users */}
        <ul className="list-container">
          {searchResults.map(eachUser => (
            <Searchprofile
              userDetailsFromList={eachUser}
              key = {eachUser.uniqueNo}  /// why we use key here we aere senidng as prop to child
              deleteUser= {this.deleteUser}  //why we wrotre here insted of index,js
            />
          ))}
        </ul>
      </div>
    )
  }
}
export default App


// const App = () => {
//   return (
//     <div>
//       <h2>This is User Profile</h2>
//       <input type="text" onChange={this.onChangeSearchInput}></input>
//       <ul>
//         {UserProfileDetails.map((eachItem) => (
//           <Searchprofile
//             key={eachItem.uniqueNo}
//             userDetailsFromList={eachItem}
//           />
//         ))}
//       </ul>
//     </div>
//   )
// }
// /*

// Props are just variables you pass from a parent component to a child component.

// The parent decides the name of the prop when calling the child.

// The child must destructure or access that prop using the same name.
// */

// export default App































































































































// import Searchprofile from './Component/ProfileSearch'

// const UserProfileDetails = [
//   {
//     uniqueNo: 1,
//     Name: "Jaswanth",
//     Age: 22,
//     Village: "AP"
//   },
//   {
//     uniqueNo: 2,
//     Name: "Banti",
//     Age: 18,
//     Village: "Gun"
//   }
// ]
// onChangeSearchInput = event =>{
//   console.log(event.target.value)
// }

// const App = () => {
//   return (
//     <div>
//       <h2>This is User Profile</h2>
//       <input type="text" onChange="onChangeSearchInput"></input>
//       <ul>
//         {UserProfileDetails.map((eachItem) => (
//           <Searchprofile
//             key={eachItem.uniqueNo}
//             userDetailsFromList={eachItem}
//           />
//         ))}
//       </ul>
//     </div>
//   )
// }
// /*

// Props are just variables you pass from a parent component to a child component.

// The parent decides the name of the prop when calling the child.

// The child must destructure or access that prop using the same name.
// */
// export default App
