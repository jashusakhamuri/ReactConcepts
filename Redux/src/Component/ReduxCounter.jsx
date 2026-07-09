import { useSelector, useDispatch } from "react-redux";
// useSelector -> Reads data from Redux Store
// useDispatch -> Sends actions to Redux Store

import { increment, decrement, reset } from "../Store/Slice/ReduxCounterSlice";
// These are Action Creators generated automatically by createSlice()

import "./ReduxCounter.css";

const ReduxCounter = () => {

  /*
    useSelector()

    Reads data from the Redux Store.

    state represents the entire Redux Store.

    Store Structure:

    {
      ReduxCounter:{
          count:0,
          performedAction:""
      }
    }

    We access the values using
    state.ReduxCounter.count
  */

  const value = useSelector((state) => state.ReduxCounter.count);

  /*
      Reads the last action performed
  */
  const action = useSelector(
    (state) => state.ReduxCounter.performedAction
  );

  /*
      useDispatch()

      dispatch() is used to send an Action to Redux.

      Component
          ↓
      dispatch(action)
          ↓
      Reducer
          ↓
      Store Updated
          ↓
      UI Re-renders automatically
  */

  const dispatch = useDispatch();

  /*
      When Increment button is clicked

      increment("Increment")

      creates an Action Object

      {
         type:"ReduxCounter/increment",
         payload:"Increment"
      }

      dispatch() sends it to the reducer.
  */
  const clickIncrement = () => {
    dispatch(increment("Increment"));
  };

  const clickDecrement = () => {
    dispatch(decrement("Decrement"));
  };

  const resetCounter = () => {
    dispatch(reset("Reset"));
  };

  return (
    <div className="counter-container">

      <div className="counter-card">

        <h1 className="counter-title">
          Redux Counter
        </h1>

        {/* Current Count */}
        <h2 className="counter-value">
          {value}
        </h2>

        {/* Last action performed */}
        <p className="counter-action">
          <span>Last Action:</span> {action || "None"}
        </p>

        <div className="button-group">

          <button
            className="btn increment-btn"
            onClick={clickIncrement}
          >
            + Increment
          </button>

          <button
            className="btn decrement-btn"
            onClick={clickDecrement}
          >
            - Decrement
          </button>

          <button
            className="btn reset-btn"
            onClick={resetCounter}
          >
            Reset
          </button>

        </div>

      </div>

    </div>
  );
};

/*
Exporting this component so it can be used
inside App.js or any other component.
*/

export default ReduxCounter;