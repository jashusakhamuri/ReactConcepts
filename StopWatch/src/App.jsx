import { useState } from "react";
import AdvancedStopwatch  from "./components/AdvancedStopwatch";

import "./App.css";

/*
App Component

Responsibilities
---------------
1. Maintains whether Clock should be visible.
2. Sends no props.
3. Renders Clock conditionally.
*/

function App() {

  // useState returns
  // Current State + Function to update State

  // const [showClock, setShowClock] = useState(false);

  // Toggle Button

  // const onToggleClock = () => {

  //   setShowClock(prevState => !prevState);

  // };

  return (

  //   <div className="app-container">

  //     <button
  //       className="toggle-button"
  //       onClick={onToggleClock}
  //     >

  //       {showClock ? "Hide Clock" : "Show Clock"}

  //     </button>

  //     {/* Conditional Rendering */}

  // {showClock && <Clock /> }
  

  //   </div>

  <AdvancedStopwatch /> );

}

export default App;