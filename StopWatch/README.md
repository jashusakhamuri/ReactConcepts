# ⏰ ReactJS Project 07 Digital Clock (Functional Components)

## 📌 Project Overview

This project demonstrates how to build a **Digital Clock** using **React Functional Components**, **useState**, and **useEffect**.

The objective of this project is **not just to display the current time**, but to understand how the React Functional Component Lifecycle works.

This project replaces the Class Component lifecycle methods:

- constructor()
- componentDidMount()
- componentDidUpdate()
- componentWillUnmount()

with modern React Hooks.

---

# 🎯 Learning Objectives

After completing this project, you will understand:

- Functional Components
- React Hooks
- useState()
- useEffect()
- Component Mounting
- Component Updating
- Component Unmounting
- Cleanup Function
- Conditional Rendering
- Event Handling
- setInterval()
- clearInterval()
- React Rendering Cycle

---

# 🛠 Technologies Used

- ReactJS
- Vite
- JavaScript **ES6**+
- **JSX**
- **HTML5**
- **CSS3**
- npm

---

# 📁 Folder Structure

```text React02-Clock

│ ├── src │ ├── components │      │ │      └── Clock │             │ │             ├── index.jsx │             └── index.css │ ├── App.jsx ├── App.css ├── main.jsx └── index.css ```

---

# 🚀 How to Run

## Install Packages

```bash npm install ```

---

## Start Development Server

```bash npm run dev ```

---

Open

``` [http://localhost:**5173**](http://localhost:**5173**) ```

---

# 📖 Project Flow

```text npm run dev

        │

        ▼

### Browser Opens

        │

        ▼

index.html

        │

        ▼

<div id=*root*></div>

        │

        ▼

main.jsx

        │

        ▼

<App/>

        │

        ▼

### User Clicks Show Clock

        │

        ▼

### Clock Component Mounts

        │

        ▼

useEffect Executes

        │

        ▼

setInterval Starts

        │

        ▼

### Every Second

        │

        ▼

setDate()

        │

        ▼

Component Re-renders

        │

        ▼

### Updated Time

        │

        ▼

### User Clicks Hide

        │

        ▼

### Cleanup Function

        │

        ▼

clearInterval()

        │

        ▼

### Component Unmounted

```

---

# 📖 Application Flow

```text ### App Component

        │

        ▼

Button

        │

        ▼

showClock

false

        │

### Button Click

        │

        ▼

true

        │

        ▼

### Clock Component

        │

        ▼

useEffect()

        │

        ▼

### Timer Starts

        │

        ▼

### Every Second

        │

        ▼

### State Updates

        │

        ▼

Component Re-render ```

---

# Functional Component Lifecycle

Unlike Class Components,

Functional Components use

``` Hooks ```

to manage lifecycle.

---

## Mounting Phase

When the component is created for the first time.

```jsx useEffect(()=>{

},[]) ```

Equivalent

```javascript componentDidMount() ```

Used for

- **API** Calls
- Timers
- Database Connection
- Event Listeners

---

## Updating Phase

Whenever State or Props change.

```jsx useEffect(()=>{

}) ```

Runs after every render.

Equivalent

```javascript componentDidUpdate() ```

---

## Unmounting Phase

When Component is removed.

```jsx return ()=>{

} ```

Equivalent

```javascript componentWillUnmount() ```

Used for

- clearInterval()
- clearTimeout()
- removeEventListener()
- Closing WebSocket
- Cancelling **API** Requests

---

# Understanding useState()

Syntax

```jsx const [state,setState]=useState(initialValue) ```

Example

```jsx const [date,setDate]=useState(new Date()) ```

Returns

``` ### State Value

- Function to Update State
```

Whenever

```jsx setDate() ```

is called,

React automatically

``` Re-renders

the Component. ```

---

# Understanding useEffect()

Syntax

```jsx useEffect(()=>{

},[]) ```

Purpose

Performs

``` ### Side Effects ```

Examples

- **API** Calls
- Timers
- Event Listeners
- Local Storage
- Authentication
- WebSocket

---

# Three Types of useEffect()

## 1 Runs Every Render

```jsx useEffect(()=>{

}) ```

Runs

``` ### Initial Render

- Every Re-render
```

---

## 2 Runs Only Once

```jsx useEffect(()=>{

},[]) ```

Runs

``` ### Only Once

### After Initial Render

```

Equivalent

``` componentDidMount() ```

---

## 3 Runs When Dependency Changes

```jsx useEffect(()=>{

},[count]) ```

Runs

``` ### Initial Render

- Whenever count changes
```

---

# Dependency Array

```jsx [] ```

means

``` ### No Dependencies ```

Run

Only Once.

---

```jsx [count] ```

means

``` Watch count ```

Whenever

count changes,

execute useEffect again.

---

```jsx [count,name] ```

means

Watch both.

Whenever

``` count

OR

name ```

changes,

React executes useEffect again.

---

# Cleanup Function

Syntax

```jsx useEffect(()=>{

    Start Something

    return ()=>{

        Stop Something

    }

},[]) ```

---

Example

```jsx useEffect(()=>{

    const timer=setInterval(()=>{

    },**1000**)

    return ()=>{

        clearInterval(timer)

    }

},[]) ```

---

# Why Cleanup?

### Without Cleanup

``` ### Component Removed

↓

### Timer Still Running

↓

### Memory Leak

↓

### Performance Issues

```

### With Cleanup

``` ### Component Removed

↓

clearInterval()

↓

### Memory Released

↓

### Application Safe

```

---

# Class Lifecycle vs Functional Lifecycle

| Class Component        | Functional Component |
| ---------------------- | -------------------- |
| constructor()          | useState()           |
| render()               | return JSX           |
| componentDidMount()    | useEffect(()=>{},[]) |
| componentDidUpdate()   | useEffect(()=>{})    |
| componentWillUnmount() | return ()=>{}        |

---

# React Rendering Cycle

``` ### Component Created

↓

Render

↓

useEffect Executes

↓

### State Changes

↓

### Render Again

↓

### State Changes

↓

### Render Again

↓

### Component Removed

↓

### Cleanup Function

```

---

# What Happens Every Second?

``` setInterval()

↓

Every 1000ms

↓

setDate(new Date())

↓

### State Updated

↓

Component Re-renders

↓

### New Time Displayed

```

---

# Concepts Learned

✅ Functional Components

✅ React Hooks

✅ useState()

✅ useEffect()

✅ Component Lifecycle

✅ Mount

✅ Update

✅ Unmount

✅ Cleanup Function

✅ Conditional Rendering

✅ Event Handling

✅ setInterval()

✅ clearInterval()

✅ React Rendering Cycle

---

# Interview Questions

### What is useEffect()?

useEffect() is a React Hook used to perform side effects such as **API** calls, timers, subscriptions, event listeners, and local storage operations.

---

### Why use Cleanup Function?

To prevent memory leaks by cleaning resources such as timers, listeners, and subscriptions when the component unmounts.

---

### Difference between

```jsx useEffect(()=>{}) ```

and

```jsx useEffect(()=>{},[]) ```

Without dependency array

``` Runs after every render. ```

With empty dependency array

``` Runs only once after the initial render. ```

---

### Which lifecycle methods does useEffect replace?

- componentDidMount()
- componentDidUpdate()
- componentWillUnmount()

---

### Why use useState?

useState stores data inside Functional Components and automatically triggers a re-render whenever the state changes.

---

# Final Learning Outcome

This project demonstrates how modern React applications manage state and lifecycle using Hooks instead of Class Components. By building a real-time digital clock, you gain practical experience with component mounting, updating, unmounting, side effects, cleanup functions, and React's rendering process. These concepts form the foundation for advanced topics such as **API** integration, routing, authentication, and complex state management in larger React applications.



# Advanced Stopwatch React Component

A fully-featured, beautifully-styled stopwatch component built with React hooks. Includes lap times, persistent state management, and responsive design.

## 🎯 Features

### ⏱️ **Core Functionality**
- **Start/Stop/Reset** controls with proper state management
- **Lap timing** with comprehensive lap history
- **Accurate time tracking** using `Date.now()` for precision
- **HH:MM:SS format** with leading zeros (00:00:00)

### 🎨 **Design Features**
- **Gradient background** with modern purple theme
- **Glass-morphism effects** on lap times
- **Smooth animations** and transitions
- **Pulse animation** when stopwatch is running
- **Hover effects** on all interactive elements
- **Fully responsive** design for all screen sizes

### ⚡ **Technical Features**
- **React hooks** (`useState`, `useEffect`) for state management
- **Memory leak prevention** with proper cleanup functions
- **Optimized performance** with 100ms update intervals
- **Conditional rendering** for better UX
- **Disabled states** for proper button management

## 🛠️ Installation

### Prerequisites
- React 16.8+ (for hooks support)
- Node.js 14+

### Installation Steps
```bash
# Clone or download the component
cd your-project-directory

# Install dependencies (if using in existing project)
npm install

# Start the development server
npm start
