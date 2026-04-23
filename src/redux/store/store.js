import { createStore } from "redux"



const init = {
  counter: 0
}

const counterReducer = (state = init, action) => {
  switch(action?.type){
    case "inc": {
      return {counter: state.counter + 1}
    }
    case "dec": {
      return {counter: state.counter - 1}
    }
    default:{
      return state
    }
  }
}



export const store = createStore(counterReducer)