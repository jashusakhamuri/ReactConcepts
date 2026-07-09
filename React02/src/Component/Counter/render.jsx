import { Component } from "react";

class Render extends Component {
  // State holds whether the user is logged in or not.
  // Changing this value will re-render the component with different buttons.
  state = { isLoggedIn: true }

  Signin = () =>{
    this.setState({isLoggedIn : false})
    
  }
  Signout = () =>{
    this.setState({isLoggedIn:true})
  }

  // Example of conditional rendering using a helper function:
  // renderAuthButton = () => {
  //   if (this.state.isLoggedIn === true) {
  //     return <button>Logout</button>
  //   }
  //   return <button>Login</button>
  // }

  /*
    Conditional rendering in React can be done in multiple ways:
    1. Using if/else statements and storing the result in a variable.
    2. Using the ternary operator (? :).
    3. Using the logical AND (&&) operator.
  */

  render() {

      // Common button style
    const buttonStyle = {
      padding: "10px 20px",
      border: "none",
      borderRadius: "5px",
      cursor: "pointer",
      fontWeight: "bold",
    }
      const loginStyle = { ...buttonStyle, backgroundColor: "green", color: "white" }
    const logoutStyle = { ...buttonStyle, backgroundColor: "red", color: "white" }
    const { isLoggedIn } = this.state
    const { greeting, name } = this.props  
    
     const headingText = isLoggedIn
      ? `${greeting} ${name} (Logged In User)`
      : `${greeting} ${name} (Logged Out User)`
    // props passed in or defaultProps

    // Example with if/else and variable:
    // let btn
    // if (isLoggedIn === true) {
    //   btn = <button>Logout</button>
    // } else {
    //   btn = <button>Login</button>
    // }

    return (


       

      <div style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          height: "100vh",
          backgroundColor: "#f0f4f8",
          fontFamily: "Arial",
        }}>

         {/* Dynamic greeting using props */}
      {/* Dynamic greeting changes with login state */}
        <h1 style={{ color: "#1f2937", marginBottom: "20px" }}>
          {headingText}
        </h1>

        {/* Example with variable:
            {btn}
        */}

        {/* Example with ternary operator:
            {isLoggedIn ? <button>Logout</button> : <button>Login</button>}
        */}

        {/* Example with logical AND operator:
            If isLoggedIn is true → show SignIn button.
            If isLoggedIn is false → show SignOut button.
        */}
        {isLoggedIn && <button style={loginStyle} onClick={this.Signin}>Sign In</button>}
        {!isLoggedIn && <button style={logoutStyle} onClick={this.Signout}>Sign Out</button>}
      </div>
    )
  }
}

Render.defaultProps = { 
  greeting: "Hello",
  name: "Jashu",
}

//  defaultProps is method i think

/*

defaultProps keyword → attaches default values to the component class.

If you render <Render /> → it shows Hello User.

If you render <Render greeting="Welcome" name="Jashu" /> → it shows Welcome Jashu.

This avoids errors when props aren’t passed, since React falls back to defaults.
*/
export default Render;
  