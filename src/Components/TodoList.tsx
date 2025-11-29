
import { FaCheckCircle } from 'react-icons/fa'
import {FaTrash} from 'react-icons/fa'

type TodoProps = {
  todo: {
    id: number;
    text: string;
    completed: boolean;
  };
  completeTodo: (id: number) => void;
  deleteTodo: (id: number) => void;
}



function Todolist({todo, completeTodo, deleteTodo}: TodoProps) {
  return (
    <>
            < div className='bg-green-600 p-2 rounded-md text-white flex justify-between my-4 '>
              <p className={todo.completed === true ? 'line-through text-gray-300' : ''}>{todo.text}</p>
              < div className='flex items-center gap-2 '>
                <FaCheckCircle className='cursor-pointer hover:text-green-300' onClick={() => completeTodo(todo.id)} />
                <FaTrash className='cursor-pointer hover:text-red-600 ml-2' onClick={() => deleteTodo(todo.id)} />
              </div>
            </div>
    </>
  )
}

export default Todolist