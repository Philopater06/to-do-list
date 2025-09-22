import { useState } from "react";

export function TodoInput(props) {
    const { handleAddClick } = props;
    const [inputValue, setInputValue] = useState('');
  return (
    <div className="input-container">
        <input placeholder="Add a new todo" value={inputValue} onChange={(e) => setInputValue(e.target.value)} />
        <button onClick={() => {
           if (!inputValue) { return }
           handleAddClick(inputValue);
           setInputValue('');
        }}>
            <i className="fa-solid fa-plus"></i>
        </button>
    </div>
  );
}