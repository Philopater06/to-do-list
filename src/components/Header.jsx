export function Header(props) {
    const { todos } = props;
    const tasks = todos.length;
    const taskOrTasks = tasks === 1 ? "task" : "tasks";

  return (
    <header>
        <h1 className="text-gradient">You have {tasks} open {taskOrTasks}.</h1>
    </header>
  );
}