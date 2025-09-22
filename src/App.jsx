import { Header } from "./components/Header"
import { Tabs } from "./components/Tabs"
import { TodoInput } from "./components/TodoInput"
import { TodoList } from "./components/TodoList"
import { useState , useEffect } from "react"
function App() {
  const [todos, setTodos] = useState([
    { input: "Add your first todo", completed: true }, 
  ]);
  const [activeTab, setActiveTab] = useState('All');



  
  const handleAddClick = (inputValue) => {
    const newTodo = [...todos, { input: inputValue, completed: false }];
    setTodos(newTodo);
    handleSaveData(newTodo);
  }
  
  
  
  const handleDeleteClick = (index) => {
    const updatedTodos = todos.filter((todo, i) => i !== index);
    setTodos(updatedTodos);
    handleSaveData(updatedTodos);
  }
  
  const handleDoneClick = (index) => {
    const updatedTodos = [...todos];
    updatedTodos[index].completed = true;
    setTodos(updatedTodos);
    handleSaveData(updatedTodos);
  }

    function handleSaveData(currTodos) {
    localStorage.setItem('todo-app', JSON.stringify({ todos: currTodos }))
  }
  
  useEffect(() => {
    if (!localStorage || !localStorage.getItem('todo-app')) { return }
    let db = JSON.parse(localStorage.getItem('todo-app'))
    setTodos(db.todos)
  }, [])

 




  return (

      <>
    
        <Header todos={todos} />
        <Tabs todos={todos} activeTab={activeTab} setActiveTab={setActiveTab} />
        <TodoList todos={todos} setTodos={setTodos} activeTab={activeTab} handleDeleteClick={handleDeleteClick} handleDoneClick={handleDoneClick} />
        <TodoInput handleAddClick={handleAddClick} />
      </>



  )
}

export default App
;