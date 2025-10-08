import TodoItem from './TodoItem';

function TodoList({ todos, onDelete, onToggle }) {
  return (
    <div className='flex-col d-flex gap-5'>
      {todos.map((todo, index) => (
        <TodoItem 
          key={index} 
          todo={todo}
          index={index}
          onDelete={onDelete} 
          onToggle={onToggle} 
        />
      ))}
    </div>
  );
}

export default TodoList;