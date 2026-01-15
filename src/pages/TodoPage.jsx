import { useEffect, useState } from "react";
import axios from "axios";
import MyHeader from "../components/MyHeader";
import { useParams } from "react-router-dom";
import todoStore from "../stores/todoStore";

export default function TodoPage() {
  const {todo, getTodo} = todoStore();
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);
  const {id} = useParams();


  const init = async () => {
    try {
      setLoading(true);
      setError(null);
      await getTodo(id);
    } catch (err) {
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    init();
  }, [id]);

  return (
    <div className="page-wrapper">
      <MyHeader isLogin={true} />

      <main className="todo-main">
        <section className="todo-card">
          <div className="todo-card-header">
            <span className="todo-badge">TODAY TODO</span>
            <h1 className="todo-title">
              네이버 스타일 Todo 상세
            </h1>
            <p className="todo-subtitle">
              JSONPlaceholder에서 가져온 Todo 데이터를 네이버 카드형 UI로 보여줍니다.
            </p>
          </div>

          <div className="todo-content">
            {error ? (
              <div className="todo-error">
                <p className="error-message">존재하지 않는 데이터입니다.</p>
                <p className="error-submessage">요청하신 Todo ID({id})를 찾을 수 없습니다.</p>
              </div>
            ) : loading ? (
              <div className="todo-loading">
                <p>로딩 중...</p>
              </div>
            ) : (
              <>
                <div className="todo-row">
                  <span className="todo-label">ID</span>
                  <span className="todo-value">{todo?.id ?? "-"}</span>
                </div>
                <div className="todo-row">
                  <span className="todo-label">제목</span>
                  <span className="todo-value todo-value-title">
                    {todo?.title ?? "-"}
                  </span>
                </div>
                <div className="todo-row">
                  <span className="todo-label">완료 여부</span>
                  <span
                    className={
                      "todo-status " +
                      (todo?.completed ? "todo-status-done" : "todo-status-pending")
                    }
                  >
                    {todo?.completed ? "완료" : "미완료"}
                  </span>
                </div>
                <div className="todo-row">
                  <span className="todo-label">사용자 ID</span>
                  <span className="todo-value">{todo?.userId ?? "-"}</span>
                </div>
              </>
            )}
          </div>

          <div className="todo-footer">
            <button 
              className="naver-btn naver-btn-primary"
              onClick={init}
              disabled={loading}
            >
              새로고침
            </button>
            <button className="naver-btn naver-btn-secondary">
              다른 Todo 보기 (예시)
            </button>
          </div>
        </section>
      </main>
    </div>
  );
}