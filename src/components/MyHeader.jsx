

export default function MyHeader({email='기본이메일', isLogin=false}) {
  return (
    <header className="main-header">
      <span className="logo">사이트 로고</span>
      <div className="header-actions">
        <input type="text" placeholder="Search" className="search-input" />
        <button className="search-btn">검색</button>
        <span>{email}</span>
        {isLogin==false ? 
        <>
         <button className="login-btn">로그인</button>
         <button className="signup-btn">회원가입</button>
        </>
        : 
        <button className="logout-btn">로그아웃</button>
        }
      </div>
    </header>
  );
}