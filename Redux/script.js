import redux from "redux";
import { createStore } from "redux";

// console.log(createStore);

let reduxState = {
    post: 0,
    name: "Arnab Ghorai",
    age: 25
}

function reducer(state, action) {
    if (action.type === "post/increment") {
        return { ...state, post: state.post + (action.payload ?? 1) }
    } else if (action.type === "post/decrement") {
        return { ...state, post: state.post - 1 }
    }

    return state;
}


// what redux will do 

// console.log(reduxState);
// reduxState = reducer(reduxState, { type: 'post/increment' });
// console.log(reduxState);
// reduxState = reducer(reduxState, { type: 'post/increment' });
// console.log(reduxState);
// reduxState = reducer(reduxState, { type: 'post/decrement' });
// console.log(reduxState);
// reduxState = reducer(reduxState, { type: 'khana/lao' });
// console.log(reduxState);
// reduxState = reducer(reduxState, { type: 'post/increment', payload: 10 });
// console.log(reduxState);