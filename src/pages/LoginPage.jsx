import MyHeader from "../components/MyHeader";

export default function LoginPage() {
  return (
    <div>

      <MyHeader email="1234@gmail.com" isLogin={false}/>
      <h1>Login Page</h1>
    </div>
  );
}