# ReactJS Project 01 - User Profile List

## Project Overview

This project is the **first ReactJS application** built to understand the fundamentals of React. Instead of focusing on advanced features, the goal is to learn how React applications are structured and how data flows between components.

The application displays a list of user profile cards. Each card contains:

* User Image
* User Name
* User Role

Although the UI is simple, this project introduces the core concepts that every React application is built upon.

---

# Technologies Used

* React JS
* Vite
* JavaScript (ES6+)
* JSX
* HTML5
* CSS3
* npm

---

# Folder Structure

```text
React01-UserProfile
│
├── public
│
├── src
│   │
│   ├── assets
│   │     ├── react.svg
│   │     ├── vite.svg
│   │     └── hero.png
│   │
│   ├── components
│   │     │
│   │     └── UserProfile
│   │            └── index.jsx
│   │
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
│
├── package.json
├── vite.config.js
└── index.html
```

---

# React Application Flow

Every React application follows the same execution flow.

```
npm run dev

        │
        ▼

Vite Development Server Starts

        │
        ▼

Browser Opens

http://localhost:5173

        │
        ▼

index.html loads

        │
        ▼

<div id="root"></div>

        │
        ▼

main.jsx starts

        │
        ▼

createRoot(root)

        │
        ▼

<App />

        │
        ▼

App Component Executes

        │
        ▼

App Returns JSX

        │
        ▼

React Converts JSX

        │
        ▼

Browser DOM

        │
        ▼

User Sees UI
```

---

# Project Component Flow

```
App.jsx
      │
      │ Stores Data
      │
      ▼

userDetails Array

      │
      │ map()
      ▼

UserProfile Component

      │
      │ Receives Props
      ▼

Displays

Image

Name

Role
```

---

# How This Project Works

## Step 1

The application starts from

```
main.jsx
```

React looks for

```html
<div id="root"></div>
```

inside

```
index.html
```

and mounts the React application into that container.

---

## Step 2

React renders

```
<App />
```

The App component becomes the parent component of the application.

---

## Step 3

Inside App.jsx

An array called

```javascript
userDetails
```

stores all user information.

Example

```javascript
[
 {
   uniqueNo:1,
   imageUrl: "...",
   name:"Jaswanth",
   role:"Software Associate"
 }
]
```

Instead of creating multiple variables, React applications usually keep related data inside an array of objects.

---

## Step 4

App.jsx loops through the array using

```javascript
map()
```

```jsx
userDetails.map(eachItem => (
    <UserProfile
        key={eachItem.uniqueNo}
        userDetails={eachItem}
    />
))
```

For every object,

React creates one UserProfile component.

---

## Step 5

Every UserProfile receives one object through Props.

```
Parent

↓

Child
```

```
App

↓

UserProfile
```

Example

```
userDetails

↓

props

↓

UserProfile
```

---

## Step 6

Inside UserProfile

Props are destructured.

```javascript
const { userDetails } = props

const { imageUrl, name, role } = userDetails
```

Now these values are directly available inside JSX.

```jsx
<img src={imageUrl} />

<h2>{name}</h2>

<p>{role}</p>
```

---

# Concepts Learned

## 1. React Components

A Component is a reusable JavaScript function that returns JSX.

Example

```jsx
function UserProfile(){

}
```

---

## 2. Functional Components

Instead of classes, modern React uses Functional Components.

Example

```jsx
const UserProfile = () => {

}
```

---

## 3. JSX

JSX allows HTML-like syntax inside JavaScript.

```jsx
<h1>Hello React</h1>
```

React converts JSX into JavaScript before rendering.

---

## 4. Parent Component

The Parent owns the data.

Example

```
App.jsx
```

Responsibilities

* Stores Data
* Sends Data
* Controls Child Components

---

## 5. Child Component

Receives data from Parent.

Example

```
UserProfile.jsx
```

---

## 6. Props

Props are used to send data from Parent to Child.

```
Parent

↓

Props

↓

Child
```

Example

```jsx
<UserProfile
    userDetails={eachItem}
/>
```

---

## 7. Object Destructuring

Instead of

```javascript
userDetails.name
```

We use

```javascript
const { name } = userDetails
```

Cleaner and easier to read.

---

## 8. Arrays of Objects

Instead of writing

```javascript
const user1

const user2

const user3
```

We store

```javascript
const users = [
 {},
 {},
 {}
]
```

This makes looping easier.

---

## 9. map()

map() loops through an array.

For every object,

React creates one component.

```
3 Objects

↓

map()

↓

3 Components
```

---

## 10. key

Every component inside map()

must have a unique key.

Example

```jsx
key={eachItem.uniqueNo}
```

React uses key internally to

* Identify Components
* Update UI Efficiently
* Remove Components
* Reorder Components

The key is NOT available inside props.

---

## 11. Import & Export

Import

```javascript
import UserProfile from './components/UserProfile'
```

Export

```javascript
export default UserProfile
```

Used for sharing components between files.

---

## 12. Images in React

Local images are imported.

```javascript
import heroImg from './assets/hero.png'
```

Then used as

```jsx
<img src={heroImg}/>
```

---

## 13. CSS Styling

Styling can be done using

* External CSS
* Inline CSS
* CSS Modules
* Styled Components

This project uses External CSS.

---

# Why Do We Use Components?

Without Components

```
App

↓

500 Lines

↓

Hard to Maintain
```

With Components

```
App

↓

UserProfile

↓

Reusable

↓

Clean Code
```

---

# Why Do We Use Props?

Without Props

```
<UserProfile/>

↓

Every Card Looks Same
```

With Props

```
<UserProfile name="Jaswanth"/>

<UserProfile name="Jashu"/>

<UserProfile name="Banti"/>
```

One Component

Multiple Outputs

---

# Why Do We Use map()?

Without map()

```
<UserProfile/>

<UserProfile/>

<UserProfile/>
```

Lots of repeated code.

With map()

```
Array

↓

map()

↓

Automatically Creates Components
```

Less code.

More reusable.

---

# Project Execution Flow

```
main.jsx

↓

App.jsx

↓

userDetails Array

↓

map()

↓

UserProfile

↓

Props

↓

JSX

↓

Browser UI
```

---

# Learning Outcome

After completing this project, you should understand:

* React Project Structure
* Vite Setup
* React Execution Flow
* JSX
* Functional Components
* Parent & Child Components
* Props
* Arrays of Objects
* map()
* key
* Object Destructuring
* Import & Export
* Image Imports
* CSS Styling
* React Rendering Process

---

# What's Next?

This project is the foundation of React.

The next projects will introduce:

* Event Handling (`onClick`, `onChange`)
* State Management (`useState`)
* Conditional Rendering
* Forms
* Controlled Components
* Lists with Dynamic Data
* API Calls
* Hooks
* Routing
* Context API
* CRUD Applications

Mastering this project makes learning those topics much easier because they all build on the same component-based architecture introduced here.
