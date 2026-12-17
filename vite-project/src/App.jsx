import { useState } from 'react'
import MessageWall from './MessageWall'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <h1>Message Wall</h1>
      <MessageWall />
    </>
  )
}

export default App
