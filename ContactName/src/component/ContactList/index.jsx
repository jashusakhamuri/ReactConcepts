import './index.css'

const ContactList = props => {
  const {contactDetails, toggleIsFavorite, onEditContact, onDeleteContact} =
    props
  const {name, mobileNo, isFavorite, id} = contactDetails

  const starImgUrl = isFavorite
    ? 'https://assets.ccbp.in/frontend/react-js/star-filled-img.png'
    : 'https://assets.ccbp.in/frontend/react-js/star-outline-img.png'

  const onClickFavoriteIcon = () => {
    toggleIsFavorite(id)
  }

  // Renamed so it no longer shadows/recurses into the prop of the same name
  const onClickEditIcon = () => {
    onEditContact(id)
  }

  const onClickDeleteIcon = () => {
    onDeleteContact(id)
  }

  return (
    <li className="table-row">
      <div className="table-cell name-column">
        <p>{name}</p>
      </div>
      <hr className="separator" />
      <div className="table-cell mobile-no-column">
        <p className="mobile-no-value">{mobileNo}</p>
        <button
          type="button"
          className="favorite-icon-container"
          onClick={onClickFavoriteIcon}
        >
          <img src={starImgUrl} className="favorite-icon" alt="star" />
        </button>

        <button
          onClick={onClickEditIcon}
          className="edit-button"
          type="button"
        >
          Edit
        </button>

        <button
          onClick={onClickDeleteIcon}
          className="delete-button"
          type="button"
        >
          Delete
        </button>

   

      </div>
    </li>
  )
}

export default ContactList