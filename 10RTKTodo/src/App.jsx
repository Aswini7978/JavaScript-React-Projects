import { useState } from 'react'

import AddTodo from './component/AddTodo'
import Todos from './component/Todos'


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <h1 className='bg-gray-500 p-4 text-center text-black-700'>Redux-Toolkit Todo</h1>
      <AddTodo/>
      <Todos/>
    </>
  )
}

export default App
