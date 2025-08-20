import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import 'bootstrap/dist/css/bootstrap.min.css'
import ClassCounter from './layout/ClassCounter'
import FnCounter from './layout/FnCounter'


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <ClassCounter/>
      <FnCounter/>
    </>
  )
}

export default App
