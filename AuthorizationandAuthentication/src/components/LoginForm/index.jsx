import './index.css'
import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import Cookies from 'js-cookie'


const LoginForm = () => {
    const navigate = useNavigate();


    const [userName, setUserName] = useState('')
    const [password, setPassword] = useState('')
    const [submitError, setSubmitError] = useState(false)
    const [errorMessaage, setErrorMessage] = useState('')
    const onChangePassword = (event) => {
        console.log(event.target.value);
        setPassword(event.target.value);

    }

    //     // ✅ Check for JWT token on mount
    //  useEffect(() => {
    //    // 🔍 Try to read the JWT token from cookies
    //   const jwtToken = Cookies.get('jwt_token')

    //   // ✅ If a token is found (user already logged in)
    //   if (jwtToken !== undefined) {
    //     // 🚀 Redirect them to home instead of showing login form
    //     navigate('/')
    //   }
    //   // ⚡ The dependency array includes navigate so the effect
    //   // runs again only if the navigate function changes
    // }, [navigate])   
    const onSubmitFailuer = (errorMessaage) => {
        setSubmitError(true)
        setErrorMessage(errorMessaage)
    }
    const onChangeUserName = (event) => {
        console.log(event.target.value);
        setUserName(event.target.value);
    }
    const onSubmitSuccess = (jwtToken) => {
        Cookies.set('jwt_token', jwtToken, { expires: 30 })
        console.log("Login success");
        navigate('/')


    };

    const OnSubmitForm = async (event) => {
        event.preventDefault()
        const userDetils = {
            full_name: userName,
            password: password
        };
        const url = 'http://localhost:3000/api/auth/login'
        const options = {
            method: "POST",
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(userDetils)
        }
        const response = await fetch(url, options)
        console.log("THis data from backend from post", response)

        const data = await response.json()
        console.log("THis data from backend from post login", data)
        if (response.ok === true) {
            onSubmitSuccess(data.token)
        }
        else {
            onSubmitFailuer(data.message)
        }

    }

    return (

        <div className='login-form-container'>
            <img
                src="https://assets.ccbp.in/frontend/react-js/nxt-trendz-logo-img.png"
                className="login-website-logo-mobile-image"
                alt="website logo"
            />
            <img
                src="https://assets.ccbp.in/frontend/react-js/nxt-trendz-login-img.png"
                className="login-image"
                alt="website login"
            />
            <form className='form-container' onSubmit={OnSubmitForm}>
                <img
                    src="https://assets.ccbp.in/frontend/react-js/nxt-trendz-logo-img.png"
                    className="login-website-logo-desktop-image"
                    alt="website logo"
                />
                <div className="input-container">
                    <label className="input-label" htmlFor="username">
                        USERNAME
                    </label>
                    <input type='text' id='username' className="username-input-filed" value={userName} onChange={onChangeUserName} />
                    <label className='input-label' htmlFor="password">
                        PASSWORD
                    </label>
                    <input type='password' id='password' className="password-input-filed" value={password} onChange={onChangePassword} />

                </div>
                <button type='submit' className='login-button'>
                    Login
                </button>
                {submitError && <p className="error-message">{errorMessaage}</p>}
            </form>
        </div>
    )

}

export default LoginForm

/*
CONCEPT NOTES
-------------
1. Controlled inputs: both <input> elements set `value={state}` AND
   `onChange={handler}`. This makes React (not the DOM) the single
   source of truth for what's in the box - every keystroke fires
   onChange, which calls setUserName/setPassword, which triggers a
   re-render that feeds the new value straight back into `value`. This
   is why we can read userName/password anywhere else in the component
   (e.g. inside OnSubmitForm) without having to reach into the DOM.

2. useState pairs: `const [userName, setUserName] = useState('')` gives
   us a piece of state (userName) and the ONLY function allowed to
   change it (setUserName). React re-renders the component automatically
   whenever a setter is called with a new value.

3. async/await + fetch: OnSubmitForm is marked `async` so we can `await`
   the network call instead of chaining .then(). `response.ok` is a
   built-in boolean on the Fetch API's Response object - true for any
   2xx status code - which is why it's checked instead of manually
   comparing response.status to 200.

4. event.preventDefault() inside the submit handler stops the browser's
   DEFAULT behaviour for a <form> submit, which is a full page reload/
   navigation to the form's `action` URL. Skipping this line would blow
   away all React state (including any error message) on every login
   attempt.

5. The commented-out useEffect block (left as-is, untouched) was an
   earlier attempt at "if already logged in, skip the login page" - it's
   effectively superseded by GatekeeperComponent.jsx, which now does that
   redirect check for every route in one place instead of duplicating it
   inside LoginForm.

6. Cookies.set(..., { expires: 30 }) from the js-cookie library stores
   the JWT in a browser cookie that expires in 30 days - this is what
   lets the user stay "logged in" across page refreshes and even after
   closing the tab, since cookies (unlike plain React state) persist
   outside of memory.
*/
