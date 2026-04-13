import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './App.css'
import Home from './Pages/Home/Home'
import Modal from './Pages/Modal/Modal'



const App = () => {
  return (
    <div>
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<Home/>} />
          <Route path='/modal' element={<Modal/>} />
        </Routes>
      </BrowserRouter>
    </div>
  )
}

export default App