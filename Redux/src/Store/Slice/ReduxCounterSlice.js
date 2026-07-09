import { createSlice } from "@reduxjs/toolkit";

/*
createSlice()

It creates

1. Initial State
2. Reducers
3. Action Creators
4. Action Types

automatically.
*/

const ReduxCounterSlice = createSlice({

    /*
        Slice Name

        Used internally to generate Action Types.

        Example

        ReduxCounter/increment
        ReduxCounter/decrement
        ReduxCounter/reset
    */

    name: "ReduxCounter",

    /*
        Initial State

        Default values of this Slice.

        Store initially contains

        {
            count:0,
            performedAction:""
        }
    */

    initialState: {

        count: 0,

        performedAction: ""

    },

    /*
        Reducers

        Reducers change the State.

        Every reducer receives

        state
        action
    */

    reducers: {

        /*
            Increment Reducer

            state

            Current State

            action

            {
                type:"ReduxCounter/increment",
                payload:"Increment"
            }

        */

        increment: (state, action) => {

            /*
                Redux Toolkit uses Immer.

                So we can directly modify state.
            */

            state.count += 1;

            console.log(action);

            state.performedAction = action.payload;

        },

        decrement: (state, action) => {
            
            if(state.count==0){
                state.count = 0
            }
            else {
                     state.count -= 1;
            }

            

            state.performedAction = action.payload;

        },

        reset: (state, action) => {

            state.count = 0;

            state.performedAction = action.payload;

        }

    }

});

/*
createSlice automatically generates

Action Creators

increment()

decrement()

reset()

*/

export const {
    increment,
    decrement,
    reset
} = ReduxCounterSlice.actions;


/*
Reducer is exported.

Store imports this reducer.

Store.js

reducer:{
    ReduxCounter:ReduxCounterSlice
}
*/

export default ReduxCounterSlice.reducer;