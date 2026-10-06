import { createStore } from 'redux';
import { createSlice, configureStore } from '@reduxjs/toolkit';

const initialState = { counter: 0, showCounter: true };

const counterSlice = createSlice({   // 모든 slice에는 name이 반드시 존재해야함
    name: 'counter',
    initialState,   // (: initialState) 생략
    reducers: {
        increment(state) {
            // 여기선 state mutate 가능
            // immer: redux toolkit은 기존 state 복제해서 변형 못하도록 막음 (불변성 유지!)
            state.counter++;
        },
        decrement(state) {
            state.counter--;
        },
        increase(state, action) {
            // state.counter = state.counter + action.amount;
            state.counter = state.counter + action.payload;
        },
        toggleCounter(state) {
            state.showCounter = !state.showCounter;
        }
    }
});

const store = configureStore({
    reducer: counterSlice.reducer
        // slice가 여러개인 경우 -> 모든 리듀서를 하나로 병합해줌
        // {
        //     counter: counterSlice.reducer
        // }
});

// 액션 생성자
export const counterActions = counterSlice.actions;

export default store;

// slice 도입전
// const counterReducer = (state = initialState, action) => {
//     if (action.type === 'increment') {
//         /** 절대 이렇게 하면 안됨 (기존의 state를 변형하면 안됨!)
//          *
//          * 리덕스에서 원본의 state는 절대 건드리지 않기!!
//          * 예기치 않은 부작용, 부정확한 state => 항상 복사해서 새로운 객체 생성하기
//          * https://www.youtube.com/watch?v=9ooYYRLdg_g
//          *
//          * state.counter++;
//          * return state;
//          */
//         return {
//             counter: state.counter + 1,
//             showCounter: state.showCounter,  // overwrite prevState
//         };
//     }
//
//     if (action.type === 'increase') {
//         return {
//             counter: state.counter + action.amount,
//             showCounter: state.showCounter,
//         }
//     }
//
//     if (action.type === 'decrement') {
//         return {
//             counter: state.counter - 1,
//             showCounter: state.showCounter,
//         };
//     }
//
//     if (action.type === 'toggle') {
//         return {
//             showCounter: !state.showCounter,
//             counter: state.counter
//         }
//     }
//
//     return state;
// };
//
// const store = createStore(counterReducer);
//
// export default store;