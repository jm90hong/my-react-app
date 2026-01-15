import MyHeader from '../components/MyHeader';


export default function HomePage() {
  return (
    <div>
      <MyHeader isLogin={true}/>
      <h1>Home Page</h1>
    </div>
  );
}