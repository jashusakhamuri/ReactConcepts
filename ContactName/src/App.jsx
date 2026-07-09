import { useState, useEffect } from 'react'
import { v4 as uuidv4 } from 'uuid'
import ContactList from './component/ContactList'
import './App.css'

// Initial data - creates the starting contacts list
const initialContactsList = [
  {
    id: uuidv4(), // Generate unique ID for this contact
    name: 'Ram',
    mobileNo: 9999988888,
    isFavorite: false, // Whether this contact is marked as favorite
  },
  {
    id: uuidv4(), // Generate unique ID for this contact
    name: 'Pavan',
    mobileNo: 8888866666,
    isFavorite: true, // This contact is marked as favorite
  },
  {
    id: uuidv4(), // Generate unique ID for this contact
    name: 'Nikhil',
    mobileNo: 9999955555,
    isFavorite: false, // This contact is not marked as favorite
  },
]

// Functional component - modern React way to create components
function App() {

  // Lazy initializer: this function only runs ONCE, on the very first render,
  // not on every re-render. That matters because reading/parsing localStorage
  // is extra work you don't want repeating unnecessarily.
  const [contactsList, setContactsList] = useState(() => {
    const storedContacts = localStorage.getItem('contactsList')
    // If something was saved before, use it. Otherwise fall back to the defaults.
    return storedContacts ? JSON.parse(storedContacts) : initialContactsList
  })










  // useState hook - creates a state variable and a function to update it
  // contactsList = current list of contacts
  // setContactsList = function to update the contacts list
  
  
  // Form state - stores what user types in the input fields
  const [name, setName] = useState('') // Current name in input field
  const [mobileNo, setMobileNo] = useState('') // Current mobile number in input field
  const [isFavoriteFilterActive, setIsFavoriteFilterActive] = useState(false) 
  
  // Edit mode state - tracks which contact we're editing
  // null = we're in "add mode" (creating new contact)
  // contactId = we're in "edit mode" (updating existing contact)
  const [editContactId, setEditContactId] = useState(null)

  // handleSubmitForm - handles both adding new contacts and updating existing ones
  const onSubmitForm = event => {
    event.preventDefault() // Prevent page refresh when form is submitted
      if (name.trim() === '' || mobileNo.trim() === '') {
    window.alert('Please enter both Name and Mobile Number')
    return
  }
    

    if (editContactId === null) {
      // ===== ADD MODE: Creating a brand new contact =====
      const newContact = {
        id: uuidv4(), // Generate unique ID for new contact
        name, // Get name from form state
        mobileNo, // Get mobile number from form state
        isFavorite: false, // New contacts start as not favorite
      }
      
      // 🔴 prevContactsList explained:
      // When setContactsList runs, React passes the CURRENT state as an argument
      // prevContactsList = the contacts list BEFORE this update
      // [...prevContactsList, newContact] = copy existing contacts + add new one
      setContactsList(prevContactsList => [...prevContactsList, newContact])
    } else {
      // ===== EDIT MODE: Updating an existing contact =====
      // 🔴 prevContactsList explained:
      // prevContactsList = the contacts list BEFORE this update
      // We map through all contacts and update only the one that matches editContactId
      setContactsList(prevContactsList =>
        prevContactsList.map(contact =>
          contact.id === editContactId // If this is the contact we're editing...
            ? {...contact, name, mobileNo} // ...update its name and mobile number
            : contact, // ...otherwise keep it exactly the same
        ),
      )
      setEditContactId(null) // Exit edit mode after updating
    }

    // Clear the form fields regardless of add/edit mode
    setName('')
    setMobileNo('')
  }

  // onChangeName - updates the name state when user types in name input
  const onChangeName = event => {
    // event.target.value = what the user typed in the input
    setName(event.target.value)
  }

  // onChangeMobileNo - updates the mobile number state when user types in mobile input
  const onChangeMobileNo = event => {
    // event.target.value = what the user typed in the input
    setMobileNo(event.target.value)
  }

  // toggleIsFavorite - flips the isFavorite status of a contact
  const toggleIsFavorite = id => {
    // 🔴 prevContactsList explained:
    // prevContactsList = the contacts list BEFORE this update
    // We map through all contacts and flip isFavorite only for the matching one
    setContactsList(prevContactsList =>
      prevContactsList.map(contact => {
        if (contact.id === id) { // If this is the contact we're toggling...


          /*
          const newContact = {...contact, isFavorite: !contact.isFavorite}
          return newContact
          */
          return {...contact, isFavorite: !contact.isFavorite} // ...flip its favorite status
        }
        return contact // ...otherwise keep it exactly the same  
        /* we created a new object with the spread operator {...contact} and updated the isFavorite property to its opposite value using !contact.isFavorite. 
        This ensures that we are not mutating the original contact object, which is important for React's state management. */
      }),
    )
  }

  // onEditContact - puts the app into "edit mode" for a specific contact
  const onEditContact = id => {
    // Find the contact we want to edit from the current contacts list
    const contactToEdit = contactsList.find(contact => contact.id === id)
    if (contactToEdit) {
      // Populate the form with the contact's current data
      setName(contactToEdit.name)
      setMobileNo(contactToEdit.mobileNo)
      // Set editContactId to put app into edit mode
      setEditContactId(id)
    }
  }

  // onCancelEdit - exits edit mode and clears the form
  const onCancelEdit = () => {
    setEditContactId(null) // Exit edit mode
    setName('') // Clear name field
    setMobileNo('') // Clear mobile field
  }


  // onDeleteContact - removes a contact from the list
  const onDeleteContact = id => {
    // 🔴 prevContactsList explained:
    // prevContactsList = the contacts list BEFORE this update
    // We filter out the contact with the matching ID
    setContactsList(prevContactsList =>
      prevContactsList.filter(contact => contact.id !== id),
    )
    // If the contact being deleted was the one we were editing, cancel the edit
    if (editContactId === id) {
      onCancelEdit()
    }
  }
  const toggleFavoriteFilter = () => {
    setIsFavoriteFilterActive(prevState => !prevState)// Filter only favorite contacts we dont create new array we just filter the existing array
    
  }

  // Helper function - returns true if we're currently editing a contact
  const isEditing = editContactId !== null

  const displayedContacts = isFavoriteFilterActive
  ? contactsList.filter(contact => contact.isFavorite)
  : contactsList

/*

useEffect(() => {...}, [contactsList]) — this is what actually keeps localStorage updated as the user adds/edits/deletes/favorites contacts.
 The dependency array [contactsList] means "run this effect again whenever contactsList (specifically, its reference) changes" —E, happens exactly on every add/edit/delete/toggle,
  since each of those creates a new array reference. You don't need to manually call localStorage.setItem inside onSubmitForm, onDeleteContact, etc. — 
this one useEffect catches all of them automatically because they all funnel through setContactsList.
*/
  useEffect(() => {
    localStorage.setItem('contactsList', JSON.stringify(contactsList))
  }, [contactsList])
  // JSX - what the component renders
  return (
    <div className="app-container">
      <div className="responsive-container">
        <h1 className="heading">Contacts</h1>
         <div className="filter-container">
  <button className="button filter-button" onClick={toggleFavoriteFilter}>
      {isFavoriteFilterActive ? 'Show All Contacts' : 'Filter Favorites'}
  </button>
</div>
        
        {/* Form that serves dual purpose: add new contacts OR edit existing ones */}
        <form className="contact-form-container" onSubmit={onSubmitForm}>
          {/* Name input field - controlled by React state */}
          <input
            value={name} // Current value comes from state
            onChange={onChangeName} // Updates state when user types
            className="input"
            placeholder="Name"
          />
          
          {/* Mobile number input field */}
          <input
            className="input"
            value={mobileNo} // Current value comes from state
            onChange={onChangeMobileNo} // Updates state when user types
            placeholder="Mobile Number"
          />
          
          {/* Submit button - text changes based on mode */}
          <button type="submit" className="button">
            {isEditing ? 'Update Contact' : 'Add Contact'}
          </button>
          
          {/* Cancel button only shows in edit mode */}
          {isEditing && (
            <button
              type="button"
              className="button cancel-button"
              onClick={onCancelEdit}
            >
              Cancel
            </button>
          )}
        </form>
        
        {/* Contacts list display */}
        <ul className="contacts-table">
          <li className="table-header">
            <p className="table-header-cell name-column">Name</p>
            <hr className="separator" />
            <p className="table-header-cell">Mobile Number</p>
          </li>
          
          {/* Map through contacts and render each one */}
          {displayedContacts.map(eachContact => (
            <ContactList
              key={eachContact.id} // React needs unique key for each item
              contactDetails={eachContact} // Pass the contact data to child component
              toggleIsFavorite={toggleIsFavorite} // Pass the favorite toggle function
              onEditContact={onEditContact} // Pass the edit function
              onDeleteContact={onDeleteContact} // Pass the delete function
            />
          ))}
        </ul>
      </div>
    </div>
  )
}

// Export the component so other components can use it
export default App
