import { useState } from "react";
import numberStore from "../stores/numberStore";


export default function PlusPage() {
 
  const {number, increase, decrease} = numberStore();



  return (
    <div className="plus-page-wrapper">
      <div className="plus-container">
        <div className="plus-number-display">{number}</div>
        <button className="plus-btn" onClick={increase}>+1</button>
      </div>
    </div>
  );
}