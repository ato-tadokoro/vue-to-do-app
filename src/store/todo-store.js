import Vuex from "vuex";

const todoStore = new Vuex.Store({
    state: {
        todolist: [],
    },
    mutations: {
        updateTodo(state, todolist) {
            state.todolist = todolist;
        }
    },
});

export { todoStore };