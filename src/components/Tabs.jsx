import { useState } from "react";

export function Tabs(props) {


    const { todos , activeTab , setActiveTab } = props;


    const tab = ['All', 'Open', 'Completed'];
    
  return (
    <nav className="tab-container">
        {
            tab.map((itm , itmidx) => {
                let count = 0;
                if (itm === 'All') {
                    count = todos.length;
                } else if (itm === 'Open') {
                    count = todos.filter(todo => !todo.completed).length;
                } else if (itm === 'Completed') {
                    count = todos.filter(todo => todo.completed).length;
                }
                return (
                    <button key = {itmidx} className={"tab-button "+ (activeTab === itm ? 'tab-selected' : ' ')} onClick={() => setActiveTab(itm)}>
                    <h4>{itm} <span>({count})</span></h4>
                    </button>
                    )
            })
        }
        <hr />
    </nav>
  );
}