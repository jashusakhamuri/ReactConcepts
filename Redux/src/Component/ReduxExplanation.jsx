import "./ReduxExplanation.css";

const ReduxExplanation = () => {
  return (
    <div className="redux-info">

      <h1>📚 Understanding Redux Toolkit</h1>

      <p>
        Redux is a <strong>State Management Library</strong>. It stores data
        in one central place called the <strong>Store</strong> so every
        component can access the same data without passing props.
      </p>

      <hr />

      <h2>1️⃣ Store</h2>

      <p>
        The Store is the central place where all application state is stored.
      </p>

      <pre>
{`Store

{
   ReduxCounter:{
      count:0,
      performedAction:""
   }
}
`}
      </pre>

      <hr />

      <h2>2️⃣ Slice</h2>

      <p>
        A Slice is one small part of the Store. Our counter has its own slice.
      </p>

      <pre>
{`ReduxCounterSlice

initialState = {
    count:0,
    performedAction:""
}
`}
      </pre>

      <hr />

      <h2>3️⃣ Initial State</h2>

      <p>
        Initial State represents the default values when the application first
        loads.
      </p>

      <pre>
{`initialState:{
    count:0,
    performedAction:""
}`}
      </pre>

      <hr />

      <h2>4️⃣ Reducers</h2>

      <p>
        Reducers update the state. Redux Toolkit uses Immer, so writing
        <code>state.count++</code> is safe.
      </p>

      <pre>
{`increment(state,action){

   state.count++

   state.performedAction = action.payload

}`}
      </pre>

      <hr />

      <h2>5️⃣ Actions</h2>

      <p>
        When you click Increment, this line executes:
      </p>

      <pre>
{`dispatch(increment("Increment"))
`}
      </pre>

      <p>
        Redux Toolkit automatically creates the following Action Object:
      </p>

      <pre>
{`
{
   type:"ReduxCounter/increment",

   payload:"Increment"
}
`}
      </pre>

      <hr />

      <h2>6️⃣ dispatch()</h2>

      <p>
        dispatch() sends the Action Object to the Reducer.
      </p>

      <pre>
{`dispatch(increment("Increment"))`}
      </pre>

      <hr />

      <h2>7️⃣ useSelector()</h2>

      <p>
        useSelector() reads data from the Redux Store.
      </p>

      <pre>
{`const value =
useSelector(
   state => state.ReduxCounter.count
)
`}
      </pre>

      <hr />

      <h2>8️⃣ Complete Flow</h2>

      <pre>
{`
User Clicks Increment Button

        │
        ▼

clickIncrement()

        │
        ▼

dispatch(increment("Increment"))

        │
        ▼

Action Object Created

{
 type:"ReduxCounter/increment",
 payload:"Increment"
}

        │
        ▼

Reducer Executes

state.count++

        │
        ▼

Redux Store Updated

        │
        ▼

useSelector()

        │
        ▼

React Re-renders Component

        │
        ▼

Updated Count Displayed
`}
      </pre>

      <hr />

      <h2>9️⃣ Data Flow Diagram</h2>

      <pre>
{`
+----------------------+
| User Clicks Button   |
+----------------------+
           │
           ▼
+----------------------+
| dispatch(action)     |
+----------------------+
           │
           ▼
+----------------------+
| Action Creator       |
| increment()          |
+----------------------+
           │
           ▼
+----------------------+
| Reducer              |
+----------------------+
           │
           ▼
+----------------------+
| Redux Store          |
+----------------------+
           │
           ▼
+----------------------+
| useSelector()        |
+----------------------+
           │
           ▼
+----------------------+
| React Re-render      |
+----------------------+
`}
      </pre>

      <hr />

      <h2>🔟 Important Hooks</h2>

      <table>
        <thead>
          <tr>
            <th>Hook</th>
            <th>Purpose</th>
          </tr>
        </thead>

        <tbody>
          <tr>
            <td>useSelector()</td>
            <td>Read data from Store</td>
          </tr>

          <tr>
            <td>useDispatch()</td>
            <td>Send actions to Store</td>
          </tr>
        </tbody>
      </table>

      <hr />

      <h2>🎯 Summary</h2>

      <pre>
{`
Component
    │
    ▼
dispatch()
    │
    ▼
Action
    │
    ▼
Reducer
    │
    ▼
Store Updated
    │
    ▼
useSelector()
    │
    ▼
React Re-render
    │
    ▼
Updated UI
`}
      </pre>

    </div>
  );
};

export default ReduxExplanation;