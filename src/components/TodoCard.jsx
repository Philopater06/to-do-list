export function TodoCard(props) {
  const { todo, handleDeleteClick, i, handleDoneClick } = props;


  return (
    <>
        <div className="card todo-item">
            <p>{todo.input}</p>
            <div className="todo-buttons">
                <button disabled={todo.completed} onClick={() => handleDoneClick(i)}>
                    <h6>Done</h6>
                </button>
                <button onClick={() => handleDeleteClick(i)}>
                    <h6>Delete</h6>
                </button>
            </div>
        </div>
    </>
  );
}