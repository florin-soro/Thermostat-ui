// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
import './App.css'
import Header from './components/Header/Header.jsx'
import ThermostatMain from './components/ThermostatMain/ThermostatMain.jsx'
function App() {
  // const [count, setCount] = useState(0)

  return (
    <>
    <div className='mainContainer'>
      <Header id="header" />
      <ThermostatMain />


    </div>
    </>
  )
}

export default App
