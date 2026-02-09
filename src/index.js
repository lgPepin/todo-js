import "./styles.css";
import { Todo, TodoList } from "./classes";
import { crearTodoHtml } from "./js/componentes";

export const todoList = new TodoList();

todoList.todos.forEach((todo) => crearTodoHtml(todo));

// const tarea = new Todo("Aprender JavaScript!!");

// todoList.nuevoTodo(tarea);

// console.log(todoList);

// crearTodoHtml(tarea);

// localStorage.setItem("mi-key", "abc123D");
// sessionStorage.setItem("mi-key", "abc123D");
// setTimeout(() => {
//   localStorage.removeItem("mi-key");
// }, 1500);

console.log("todos", todoList.todos);
