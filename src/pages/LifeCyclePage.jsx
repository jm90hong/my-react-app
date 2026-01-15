import { useEffect, useState } from "react";



export default function LifeCyclePage() {

   const [text, setText] = useState('안녕하세요');

   
   useEffect(()=>{
      alert('페이지 초기함수')
   }, []);


   useEffect(()=>{
      alert('text 변경함수');
   },[text]);

   


   const handleClick = () => {
    setText('hello');
   }


   return (
    <div>
        <h1>LifeCyclePage</h1>
        <h2 >{text}</h2>
        <button onClick={handleClick}>버튼</button>
    </div>
   );
}


