export const TODO_KEY = 'todos';

export function saveTodos(todos) {
    console.log('added')
    localStorage.setItem(TODO_KEY, JSON.stringify(todos));
}

export function loadTodos() {
    console.log('init')
    const data = localStorage.getItem(TODO_KEY);
    return data ? JSON.parse(data) : [];
}