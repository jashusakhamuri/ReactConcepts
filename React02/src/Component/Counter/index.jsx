import { Component } from "react"

class Counter extends Component {

    // State object holds the dynamic value (count).
  // React re-renders the component whenever state changes.
  state = { count: 0 }
    // onIncrement uses setState with a function.
  // React passes the previous state (prevState) into that function.
  // This ensures we always get the latest count value before updating.
  onIncrement = () => {
    this.setState((prevState) => ({ count: prevState.count + 1 }))

    /// above one is Function in class of Component so we should use this.setState
  }
 // onDecrement works the same way.
  // prevState gives us the last count value, then we subtract 1.
  onDecrement = () => {
    this.setState((prevState) => ({ count: prevState.count - 1 }))
  }
// onReset sets count directly to 0.
  // No need for prevState here because we’re not calculating from the old value.
  onReset = () => {
    this.setState({ count: 0 })
  }

  render() {


    // Destructure count from state so we can use it directly in JSX.
    const { count } = this.state

    // Conditional styling
    let textStyle = {
      fontSize: "24px",
      fontWeight: "bold",
      marginBottom: "20px",
    }

    let displayText = count

    if (count < 0) {
      textStyle.color = "red"
      displayText = "Boom"
    } else if (count > 0) {
      textStyle.color = "green"
      displayText = count
    } else {
      textStyle.color = "gray"
      displayText = "Zero"
    }

    return (
        // it return only parent element only
        /*
         <div>
             <div></div>
             <div></div>
          </div>  or instead of this we can also use Fragment also <> </>   
        */
         
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          height: "100vh",
          backgroundColor: "#f0f4f8",
          fontFamily: "Arial",
        }}
      >
        <h1 style={{ color: "#1f2937", marginBottom: "10px" }}>Counter Example</h1>
        <h3 style={textStyle}> COUNT:{displayText}</h3>

        <div style={{ display: "flex", gap: "10px" }}>
          <button
            onClick={this.onIncrement}
            style={{
              padding: "10px 20px",
              backgroundColor: "green",
              color: "white",
              border: "none",
              borderRadius: "5px",
              cursor: "pointer",
            }}
          >
            Increment
          </button>

          <button
            onClick={this.onDecrement}
            style={{
              padding: "10px 20px",
              backgroundColor: "red",
              color: "white",
              border: "none",
              borderRadius: "5px",
              cursor: "pointer",
            }}
          >
            Decrement
          </button>

          <button
            onClick={this.onReset}
            style={{
              padding: "10px 20px",
              backgroundColor: "gray",
              color: "white",
              border: "none",
              borderRadius: "5px",
              cursor: "pointer",
            }}
          >
            Reset
          </button>
        </div>
      </div>
    )
  }
}

export default Counter


