import { useState } from 'react';
import TodoList from './TodoList';

type Todos ={
    id: number;
    text: string;
    completed: boolean;
}

function TodoApp() {

const [inputValue, setInputValue] = useState<string>('');
const [todos, setTodos] = useState<Todos[]>([]);

const addTodo = () => {
  // Function to add a new todo item
  if(!inputValue.trim()) return; 
  // wrong logic causing early return

  // corrected after debugging
  // if(!inputValue.trim()) return;

  const newTodo = {
    id: Date.now(),
    text: inputValue,
    completed: false,
  }

  console.log(newTodo);
  console.log("Added");
  setTodos((prevTodos) => [...prevTodos, newTodo]);
  setInputValue('');
}

const completeTodo = (id: number ) => {
  setTodos(
    todos.map((todo)  => 
      todo.id === id ? {...todo, completed: true } : todo
    )
  )
}

const deleteTodo = (id: number) => {
  setTodos(todos.filter((todo) => todo.id !== id));
}



  return (
    <>
      <div className='bg-green-800 min-h-screen flex justify-center items-center '>
        <div className="max-w-[500px] w-[90%] bg-slate-200 p-4 rounded-md shadow-black shadow-md">
          <h1 className='text-center text-2xl font-bold'>MY TODO APP</h1>
          <div className='flex gap-2 items-center justify-center mt-4'>
            <input 
            type="text" 
            className='flex-3 w-full p-2 rounded-md placeholder-green-500 border-2 border-green-500' 
            placeholder='Add a new task...' 
            value={inputValue} onChange={(e) => setInputValue(e.target.value)} 
            />
            <button 
            onClick={addTodo}
            className='flex-1 w-full bg-green-600 text-white p-3 rounded-md hover:bg-green-700 transition'>Add Task</button>
          </div>
         <div>
            <h1 className='text-center text-xl font-bold'>Todos</h1>
            
           {todos.map((todo) => {
                return <TodoList key={todo.id} todo={todo} completeTodo={completeTodo} deleteTodo={deleteTodo} />;
            })}

        </div>
        </div>
      </div>
    </>
  )
}

export default TodoApp
