import { createStore } from 'redux';

const initialState = { counter: 0, showCounter: true };

const counterReducer = (state = initialState, action) => {
    if (action.type === 'increment') {
        /** 절대 이렇게 하면 안됨 (기존의 state를 변형하면 안됨!)
         * 리덕스에서 원본의 state는 절대 건드리지 않기!!
         * 예기치 않은 부작용, 부정확한 state => 항상 복사해서 새로운 객체 생성하기
         * https://www.youtube.com/watch?v=9ooYYRLdg_g
         *
         * state.counter++;
         * return state;
         *
         */
        return {
            counter: state.counter + 1,
            showCounter: state.showCounter,  // overwrite prevState
        };
    }

    if (action.type === 'increase') {
        return {
            counter: state.counter + action.amount,
            showCounter: state.showCounter,
        }
    }

    if (action.type === 'decrement') {
        return {
            counter: state.counter - 1,
            showCounter: state.showCounter,
        };
    }

    if (action.type === 'toggle') {
        return {
            showCounter: !state.showCounter,
            counter: state.counter
        }
    }

    return state;
};

const store = createStore(counterReducer);

export default store;