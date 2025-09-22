import { TodoCard } from "./TodoCard";

export function TodoList(props) {


  const { todos , activeTab  } = props;
  const filteredTodos = activeTab === 'All' ?
        todos :
        activeTab === 'Completed' ?
            todos.filter(val => val.completed) :
            todos.filter(val => !val.completed)


  return (
    <>
      {filteredTodos.map((todo, index) => {
        const i =  todos.findIndex(val => val.input == todo.input);

        return (
          <TodoCard
            key={index}
            {...props}
            i={i}
            todo={todo} />
        );
      })}
    </>
  );
}