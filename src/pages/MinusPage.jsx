import numberStore from "../stores/numberStore";

export default function MinusPage() {
  const {number, decrease} = numberStore();


  return (
    <div className="plus-page-wrapper">
      <div className="plus-container">
        <div className="plus-number-display">{number}</div>
        <button className="minus-btn" onClick={decrease}>-1</button>
      </div>
    </div>
  );
}
