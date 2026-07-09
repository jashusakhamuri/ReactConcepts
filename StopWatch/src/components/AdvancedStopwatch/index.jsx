

  // import { useState, useEffect } from "react";

// import "./index.css";

// /*
// =====================================================

// Clock Component

// This Component demonstrates

// ✔ useState()

// ✔ useEffect()

// ✔ Component Mount

// ✔ Component Unmount

// ✔ Cleanup Function

// =====================================================
// */

// function Clock() {

//   /*
//   State

//   Stores current Date Object.

//   Initially

//   date = Current Time
//   */

//   const [date, setDate] = useState(new Date());

//   /*
//   =====================================================

//   useEffect()

//   Syntax

//   useEffect(() => {

//       Code

//       return ()=>{

//           Cleanup Code

//       }

//   }, [])

//   =====================================================

//   [] means

//   Run ONLY ONCE

//   Equivalent Class Lifecycle

//   componentDidMount()

//   =====================================================
//   */

//   useEffect(() => {

//     console.log("Clock Mounted");

//     /*
//     Start Timer

//     Every 1 Second

//     Update Current Time
//     */

//     const timerID = setInterval(() => {

//       setDate(new Date());

//     }, 1000);

//     /*
//     Cleanup Function

//     Runs when Component is removed.

//     Equivalent

//     componentWillUnmount()
//     */

//     return () => {

//       console.log("Clock Unmounted");

//       clearInterval(timerID);

//     };

//   }, []);

//   return (

//     <div className="clock-container">

//       <h1>Clock</h1>

//       <h2>{date.toLocaleTimeString()}</h2>

//     </div>

//   );

// }

// export default Clock;

// /*
// 1. Clock component added to DOM
// 2. useEffect runs (empty array dependency)
// 3. "Clock Mounted" logs to console
// 4. setInterval starts
// 5. Component renders with initial time
// 6. User sees clock updating every second



// Updating Phase:


// 1. setInterval calls setDate() every second
// 2. React updates state (date)
// 3. Component re-renders with new time
// 4. UI shows updated time


// Unmounting Phase:


// 1. Clock component removed from DOM
// 2. Cleanup function runs automatically
// 3. "Clock Unmounted" logs to console
// 4. clearInterval() stops the timer
// 5. No memory leaks!





// // Like when you plug in/unplug a lamp:
// useEffect(() => {
//   console.log("Lamp plugged in - on!"); // Component mounts
  
//   return () => {
//     console.log("Lamp unplugged - off!"); // Component unmounts
//   };
// }, []);

// React automatically:

// Plugs in your component when it appears
// Unplugs your component when it disappears
// Turns off your cleanup functions (like turning off the lamp)


// */

import React, { useState, useEffect } from "react";
import "./index.css";

/**
 * Advanced Stopwatch Component
 * A fully-featured stopwatch with lap times, persistent state, and beautiful UI
 */
function AdvancedStopwatch() {
 
 // =====================================================================
 // STATE VARIABLES
 // =====================================================================
 
 /**
  * elapsedTime: Total elapsed time in seconds
  * Updates every 100ms for smooth display
  */
 const [elapsedTime, setElapsedTime] = useState(0);
 
 /**
  * isRunning: Boolean to control stopwatch state
  * true = stopwatch is running, false = stopped
  */
 const [isRunning, setIsRunning] = useState(false);
 
 /**
  * startTime: Timestamp when stopwatch was started
  * Used to calculate elapsed time accurately
  */
 const [startTime, setStartTime] = useState(null);
 
 /**
  * lapTimes: Array of lap times in seconds
  * Each lap records the elapsed time when lap button is pressed
  */
 const [lapTimes, setLapTimes] = useState([]);
 
 // =====================================================================
 // SIDE EFFECTS - TIMING LOGIC
 // =====================================================================
 
 useEffect(() => {
 /**
  * This effect manages the stopwatch timing
  * Only runs when isRunning is true
  */
 
 // If stopwatch is not running, do nothing
 if (!isRunning) return;

 // Set up interval that updates every 100ms for smooth display
 const interval = setInterval(() => {
 // Get current time and elapsed time from start
 const currentTime = Date.now();
 const elapsed = currentTime - startTime;
 
 // Update elapsedTime rounded to nearest second
 setElapsedTime(Math.round(elapsed / 1000));
 }, 100); // Update 10 times per second
 // 100 milliseconds = 0.1 seconds
// 1000 milliseconds = 1 second
// 1000ms = 1s, 10000ms = 10s, etc.

 // Cleanup function: called when component unmounts or dependencies change
 return () => {
 // Clear the interval to prevent memory leaks
 clearInterval(interval);
 };
 }, [isRunning, startTime]); // Dependencies: re-run only when these change
 
 // =====================================================================
 // EVENT HANDLERS
 // =====================================================================
 
 /**
  * handleStart: Starts the stopwatch
  * Sets current time as start time and sets isRunning to true
  */
 const handleStart = () => {
 setStartTime(Date.now());
 setIsRunning(true);
 };
 
 /**
  * handleStop: Stops the stopwatch
  * Simply sets isRunning to false
  */
 const handleStop = () => setIsRunning(false);
 
 /**
  * handleReset: Resets the stopwatch completely
  * Clears all state: time, start time, running state, and lap times
  */
 const handleReset = () => {
 setElapsedTime(0);
 setStartTime(null);
 setIsRunning(false);
 setLapTimes([]);
 };
 
 /**
  * handleLap: Records a lap time
  * Calculates current elapsed time and adds it to lapTimes array
  */
 const handleLap = () => {
 const currentTime = Date.now() - startTime;
 const lapTime = Math.round(currentTime / 1000);
  /*1 second = 1000 milliseconds  ✅ ALWAYS!
  convertSecondsToTime(3665);
  hours = Math.floor(3665 / 3600) = 1(quoitent)
  remaining = 3665 % 3600 = 65  (remainder)
  minutes = Math.floor(65 / 60) = 1
seconds = 65 % 60 = 5
 Result: { hours: 1, minutes: 1, seconds: 5 }       

  */
 setLapTimes([...lapTimes, lapTime]);
 };
 
 // =====================================================================
 // TIME FORMATTING
 // =====================================================================
 
 /**
  * Convert total seconds to HH:MM:SS format
  * Extracts hours, minutes, and seconds from total seconds
  */
 const hours = Math.floor(elapsedTime / 3600); // 60 * 60 = 3600 seconds in hour
 const minutes = Math.floor((elapsedTime % 3600) / 60); // Remaining minutes
 const seconds = elapsedTime % 60; // Remaining seconds
 
 // Format each component with leading zeros for HH:MM:SS display
 const formattedTime = `${hours
 .toString()
 .padStart(2, '0')
 }:${minutes.toString().padStart(2, '0')}:${seconds
 .toString()
 .padStart(2, '0')
 }`;
 
 // =====================================================================
 // RENDER METHOD
 // =====================================================================
 
 return (
 // Main container with conditional class for running animation
 <div className={`stopwatch-container ${isRunning ? 'is-running' : ''}`}>
 
 <div className="stopwatch-header">
 <h2 className="stopwatch-display">
 {/* Hours component with leading zero */}
 <span>{hours.toString().padStart(2, '0')}</span>:
 {/* Minutes component with leading zero */}
 <span>{minutes.toString().padStart(2, '0')}</span>:
 {/* Seconds component with leading zero */}
 <span>{seconds.toString().padStart(2, '0')}</span>
 </h2>
 </div>
 
 {/* Display total elapsed time in multiple formats */}
 <p className="stats-display">
 Total: {elapsedTime} seconds ({hours}h {minutes}m {seconds}s)
 </p>
 
 {/* Control buttons grid */}
 <div className="controls">
 {/* Start button - disabled when already running */}
 <button 
 className="control-btn start" 
 onClick={handleStart}
 disabled={isRunning}
 >
 Start
 </button>
 
 {/* Stop button - disabled when not running */}
 <button 
 className="control-btn stop" 
 onClick={handleStop}
 disabled={!isRunning}
 >
 Stop
 </button>
 
 {/* Reset button - always enabled */}
 <button 
 className="control-btn reset" 
 onClick={handleReset}
 >
 Reset
 </button>
 
 {/* Lap button - disabled when not running */}
 <button 
 className="control-btn lap" 
 onClick={handleLap}
 disabled={!isRunning}
 >
 Lap
 </button>
 </div>
 
 {/* Lap times display section */}
 <div className="laps-display">
 <h3 className="laps-title">Lap Times:</h3>
 
 {/* No laps message - shown when lapTimes array is empty */}

 {lapTimes.length === 0 ? (
 <div className="no-laps">
 No laps yet. Start the stopwatch and press Lap!
 </div>
 ) : (
 // Map over lapTimes and display each lap
 lapTimes.map((lap, index) => {
 // Convert lap time to HH:MM:SS format
 const lapHours = Math.floor(lap / 3600);
 const lapMinutes = Math.floor((lap % 3600) / 60);
 const lapSeconds = lap % 60;
 
 const formattedLap = `${lapHours
 .toString()
 .padStart(2, '0')
 }:${lapMinutes.toString().padStart(2, '0')}:${lapSeconds
 .toString()
 .padStart(2, '0')
 }`;
 
 return (
 <div key={index} className="lap-item">
 {/* Lap number */}
 <span className="lap-number">Lap {index + 1}:</span>
 {/* Formatted lap time */}
 <span className="lap-time">{formattedLap}</span>
 </div>
 );
 })
 )}
 </div>
 </div>
    );
}

// Export the component as default for use in other files
export default AdvancedStopwatch;



