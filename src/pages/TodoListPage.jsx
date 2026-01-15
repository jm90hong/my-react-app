import todoStore from "../stores/todoStore";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";


export default function TodoListPage() {
  // UI만을 위한 샘플 데이터 (10개)
  const sampleTodos = [
    { id: 1, title: "delectus aut autem", completed: false, userId: 1 },
    { id: 2, title: "quis ut nam facilis et officia qui", completed: false, userId: 1 },
    { id: 3, title: "fugiat veniam minus", completed: false, userId: 1 },
    { id: 4, title: "et porro tempora", completed: true, userId: 1 },
    { id: 5, title: "laboriosam mollitia et enim quasi adipisci quia provident illum", completed: false, userId: 1 },
    { id: 6, title: "qui ullam ratione quibusdam voluptatem quia omnis", completed: false, userId: 1 },
    { id: 7, title: "illo expedita consequatur quia in", completed: false, userId: 1 },
    { id: 8, title: "quo adipisci enim quam ut ab", completed: true, userId: 1 },
    { id: 9, title: "molestiae perspiciatis ipsa", completed: false, userId: 1 },
    { id: 10, title: "illo est ratione doloremque quia maiores aut", completed: true, userId: 1 },
  ];


  const {todos, getTodos} = todoStore();
  const navigate = useNavigate();
  useEffect(() => {
    getTodos();
  }, []);

  return (
    <div className="todo-list-page-wrapper">
      <div className="todo-list-container">
        <div className="todo-list-header">
          <h1 className="todo-list-title">Todo List</h1>
          <p className="todo-list-subtitle">총 {sampleTodos.length}개의 할 일</p>
        </div>
        
        <div className="todo-list-grid">
          {todos.map((todo) => (
            <div onClick={() => navigate(`/todo/${todo.id}`)} key={todo.id} className="todo-card-item">
              <div className="todo-card-item-header">
                <span className="todo-card-id">#{todo.id}</span>
                <span
                  className={
                    "todo-card-status " +
                    (todo.completed ? "todo-card-status-done" : "todo-card-status-pending")
                  }
                >
                  {todo.completed ? "완료" : "진행중"}
                </span>
              </div>
              <div className="todo-card-item-body">
                <h3 className="todo-card-title">{todo.title}</h3>
              </div>
              <div className="todo-card-item-footer">
                <span className="todo-card-user">User ID: {todo.userId}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}