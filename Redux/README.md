# Redux Toolkit Counter Project

## What is Redux?

Redux is a **State Management Library**.

Instead of passing data through multiple components (Prop Drilling), Redux stores data in one central place called the **Store**.

--------------------------------------------------

## Main Terminologies

### Store

The Store holds the entire application state.

Example

```

Store

{
ReduxCounter:{
count:0,
performedAction:""
}
}

```

--------------------------------------------------

### Slice

A Slice is a small portion of the Store.

Example

ReduxCounter Slice

```

{
count:0,
performedAction:""
}

```

--------------------------------------------------

### Initial State

Default values.

```

initialState:{
count:0,
performedAction:""
}

```

--------------------------------------------------

### Reducer

Reducers change the State.

Example

```

increment(state){

state.count++

}

```

--------------------------------------------------

### Action

Action tells Redux

"What happened?"

Example

```

{
type:"ReduxCounter/increment",
payload:"Increment"
}

```

--------------------------------------------------

### Dispatch

dispatch() sends an Action to Redux.

Example

```

dispatch(increment("Increment"))

```

--------------------------------------------------

### useSelector()

Reads data from Store.

Example

```

const value =
useSelector(state=>state.ReduxCounter.count)

```

--------------------------------------------------

### useDispatch()

Used to send Actions.

```

const dispatch = useDispatch()

dispatch(increment())

```

--------------------------------------------------

# Complete Flow

```

User Clicks Button

↓

clickIncrement()

↓

dispatch(increment("Increment"))

↓

Action Created

↓

{
type:"ReduxCounter/increment",
payload:"Increment"
}

↓

Reducer Executes

↓

state.count++

↓

Redux Store Updated

↓

useSelector gets new value

↓

React Component Re-renders

↓

Updated UI appears

```

--------------------------------------------------

# Folder Structure

```

src

│

├── Store

│ ├── Store.js

│ │

│ └── Slice

│

│ └── ReduxCounterSlice.js

│

├── Components

│

├── ReduxCounter.jsx

│

└── App.jsx

```

--------------------------------------------------

# Redux Flow Diagram

```

+--------------------+

| User Clicks Button |

+--------------------+

|

v

+--------------------+

| dispatch(action) |

+--------------------+

|

v

+--------------------+

| Action Creator |

| increment() |

+--------------------+

|

v

+--------------------+

| Action Object |

| type |

| payload |

+--------------------+

|

v

+--------------------+

| Reducer |

+--------------------+

|

v

+--------------------+

| Redux Store |

+--------------------+

|

v

+--------------------+

| useSelector() |

+--------------------+

|

v

+--------------------+

| React Component |

| Re-renders |

+--------------------+

```

--------------------------------------------------

# Internal Flow

```

Component

↓

dispatch()

↓

Action

↓

Reducer

↓

Store Updated

↓

React Detects Change

↓

useSelector()

↓

UI Updated

```

--------------------------------------------------

# Why Redux Toolkit?

- Less Boilerplate
- Automatic Action Creators
- Automatic Action Types
- Immer allows direct state mutation syntax
- Easier to maintain
- Recommended by the Redux Team

--------------------------------------------------

# Interview Questions

### Why use Redux?

To manage shared application state efficiently without prop drilling.

### What is a Slice?

A Slice is a section of the Redux Store containing its own state and reducers.

### What does useSelector do?

Reads data from the Redux Store.

### What does useDispatch do?

Sends actions to the Store.

### What is dispatch?

A function that sends an action to Redux so reducers can update the state.

### What is payload?

Extra data sent with an action.

### Why can we write state.count++ in Redux Toolkit?

Because Redux Toolkit uses **Immer**, which safely converts mutable-looking code into immutable updates behind the scenes.