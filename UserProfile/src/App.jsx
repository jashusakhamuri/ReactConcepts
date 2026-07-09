// Import UserProfile Component
import UserProfile from './components/UserProfile'

// Import Images
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'

import './App.css'

/*
----------------------------------------
Array of Objects
----------------------------------------

Instead of creating multiple variables,
React usually stores related data inside an Array.

Each Object represents ONE USER.
*/

const userDetails = [
  {
    uniqueNo: 1,
    imageUrl: reactLogo,
    name: "Jaswanth",
    role: "Software Associate"
  },

  {
    uniqueNo: 2,
    imageUrl: viteLogo,
    name: "Jashu",
    role: "Software Associate"
  },

  {
    uniqueNo: 3,
    imageUrl: heroImg,
    name: "Banti",
    role: "Software Associate"
  }
]

/*
App Component

Parent Component

Responsibilities

1.Store data
2.Send data to child component
*/

const App = () => (

  <div className="list-container">
<h2
  style={{
    color: 'rgb(59, 148, 59)',
    fontSize: '24px',
    fontWeight: 'bold',
    margin: '0',
    fontFamily: 'Arial',
    textAlign: 'center'
  }}
>
  UserList
</h2>

    <ul>

      {
        /*
        map()

        Loops through every object
        inside userDetails array.

        eachItem contains ONE object at a time.
        */

        userDetails.map((eachItem) => (

          /*
          key

          React needs key to identify
          each component uniquely.

          Never use index if unique id exists.
          */

          <UserProfile
            key={eachItem.uniqueNo}
            userDetails={eachItem}
          />

        ))
      }

    </ul>

  </div>

)

export default App

/*
4. Props

Props are used to send data from a Parent Component to a Child Component.

<UserProfile userDetails={eachItem}/>
5. map()

map() loops through an array and returns a new JSX element for each item.

userDetails.map(...)
6. key

key helps React uniquely identify each rendered component, making updates efficient.

key={eachItem.uniqueNo}

*/

/*

Alright bro, let’s break down exactly what this line does:

```jsx
<UserProfile
  key={eachItem.uniqueNo}
  userDetails={eachItem}
/>
```

---

## 🔎 Explanation

- **`<UserProfile />`**  
  This is your **child component**. Every time React loops through the `userDetails` array, it creates one `<UserProfile />` for each object.

- **`key={eachItem.uniqueNo}`**  
  - `key` is a **special React prop**.  
  - It’s used internally by React to keep track of which list items change, so React can efficiently update only the changed ones instead of re-rendering the whole list.  
  - Important: `key` is **not passed into props** of the child component. That’s why you can’t access it inside `UserProfile`. If you want to use the value inside the component, you must pass it separately (e.g., `uniqueNo={eachItem.uniqueNo}`).

- **`userDetails={eachItem}`**  
  - This is a **custom prop** you defined.  
  - It sends the entire object (`eachItem`) from the array into the child component.  
  - Inside `UserProfile`, you destructure it:
    ```js
    const { userDetails } = props
    const { imageUrl, name, role } = userDetails
    ```
    So each card gets its own image, name, and role.

---

## 🔎 Flow in Your Project

1. **App.jsx** has an array `userDetails` with 3 objects.  
2. `map()` loops through the array.  
3. For each object (`eachItem`), React creates a `<UserProfile />`.  
4. React uses `key={eachItem.uniqueNo}` internally to track that component.  
5. The child receives `userDetails={eachItem}` as props → renders the card with image, name, role.  
6. Browser shows a list of user cards.

---

## ✅ Quick Recap
- **UserProfile** → child component.  
- **key** → unique identifier for React’s internal diffing, not available in props.  
- **userDetails prop** → actual data passed to child, accessible inside component.  
- **Flow** → `App` maps array → passes data → `UserProfile` renders UI.

---

👉 Do you want me to also show you a **React map + props diagram** so you can visually see how `App` loops and passes data into `UserProfile`?*/