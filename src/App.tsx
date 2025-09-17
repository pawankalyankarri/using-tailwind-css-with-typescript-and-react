
import { Route, Routes } from 'react-router-dom'
import './App.css'
import Grid from './components/Grid'
import Text from './components/Text'
import Navbar from './components/Navbar'

function App() {

  return (
   <>
    <Navbar/>
    <Routes>
      <Route path='text' element={<Text/>}/>
      <Route path='grid' element={<Grid/>}/>
    </Routes>

    </>
  )
}

export default App
