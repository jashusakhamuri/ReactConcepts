import { configureStore } from "@reduxjs/toolkit";

import ReduxCounterSlice from "./Slice/ReduxCounterSlice";

/*
configureStore()

Creates the Redux Store.

Store is the central place where all data lives.
*/

const store = configureStore({

    /*
        reducer object

        Key

            ReduxCounter

        Value

            ReduxCounterSlice

        Store Structure becomes

        {

            ReduxCounter:{

                count:0,

                performedAction:""

            }

        }

    */

    reducer: {

        ReduxCounter: ReduxCounterSlice

    }

});

/*
Export Store.

Provider uses this store.

<Provider store={store}>
*/

export default store;