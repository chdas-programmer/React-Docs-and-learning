import React, { useState } from 'react';
function App(){

  const [allTodos,setAllTodos]=useState([]);
  const [todos,setTodos]=useState([]);
  const [inputValue,setInputValue]=useState('');

  const handleAdd = () => {
        const obj = {
            task: inputValue,
            completed: false,
            id:todos.length + 1
        }
        if (!inputValue.trim()) return;
        setAllTodos([...allTodos, obj]);
        setTodos([...todos, obj]);
        setInputValue('');
    };
  
  const handleCompleteTask = (id) => {

    const updatedTodos = todos.map((todo) => {
      if (todo.id === id) {
        return {
          ...todo,
          completed: !todo.completed,
        };
      }

      return todo;
    });
    setAllTodos(updatedTodos);
    setTodos(updatedTodos);
    };


  return (
    <div className='flex items-center justify-center flex-col gap-4 mt-10 '>
    <h1 className='text-2xl font-bold'>Todo List</h1>

  
  <div className='w-96 flex flex-col gap-4 items-center'>
    
    <div className='flex items-center gap-4'>
      <input 
        type="text" 
        placeholder='Enter a todo' 
        className='border-b border-gray-500 p-2 focus:outline-none flex-1'
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        onKeyDown={(e) => e.key === 'Enter' && handleAdd()}
      />
      
      <button 
        className='bg-blue-500 text-white rounded-md p-1 hover:bg-blue-600 cursor-pointer'
        onClick={handleAdd}>
        Add Todo
      </button>
    </div>

    <div className='flex gap-4 border rounded-md border-gray-100 p-2 bg-gray-100 '>
      <button className='bg-green-500 text-white rounded-md p-1 hover:bg-green-600 cursor-pointer'
      onClick={() => setTodos(allTodos.filter(todo => todo.completed))}
      >Completed tasks</button>
      <button className='bg-yellow-500 text-white rounded-md p-1 hover:bg-yellow-600 cursor-pointer'
      onClick={() => setTodos(allTodos.filter(todo => !todo.completed))}
      >Pending tasks</button>
      <button className='bg-violet-500 text-white rounded-md p-1 hover:bg-violet-600 cursor-pointer'
      onClick={() => setTodos(allTodos)}
      >All tasks</button>
    </div>

    <ol className='w-68 flex flex-col gap-4 mt-4 '>
      {todos.map((todo, index) => (
        <div className='flex items-center gap-4 border p-4 rounded-md bg-gray-100 hover:bg-gray-200 border-gray-100' key={todo.id}>
          {todo.completed ? (
            <input type="checkbox" className='h-5 w-5 cursor-pointer' checked onClick={() => handleCompleteTask(todo.id)}/>
          ) : (
            <input type="checkbox" className='h-5 w-5 cursor-pointer' onClick={() => handleCompleteTask(todo.id)}/>
          )}
         {todo.completed ? <li className='flex-1 line-through'>{todo.task}</li> : <li className='flex-1'>{todo.task}</li>}
          <button 
            onClick={() => {
              setTodos(todos.filter((_, i) => i !== index))
              setAllTodos(allTodos.filter((_, i) => i !== index))}} 
            className='bg-red-400 text-white rounded-md p-1 hover:bg-red-600 cursor-pointer'>
            Delete
          </button>
        </div>
      ))}
    </ol>


    <button onClick={() => {
      setTodos([]);
      setAllTodos([]);
    }} className='text-center bg-gray-500 text-white rounded-md p-1 hover:bg-gray-600 cursor-pointer'>
      Clear Todos
    </button>
  </div>
</div>
  );
}

export default App;