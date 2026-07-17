import './App.css'
import Home from './pages/Home'
import Notes from './pages/Notes'
import Todo_list from './pages/Todo_list'
import Profile from './pages/Profile'
import Settings from './pages/Settings'
import Sgpa_calculator from './pages/Sgpa_calculator'
import Layout from './Layout'
import Academic_Calander from './pages/Academic_Calander'
import { BrowserRouter, Routes, Route } from 'react-router-dom'

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<Layout/>}>
          <Route index element={<Home/>}/>
          <Route path='home' element={<Home/>}/>
          <Route path='sgpa_calculator' element={<Sgpa_calculator/>}/>
          <Route path='notes' element={<Notes/>}/>
          <Route path='todos' element={<Todo_list/>}/>
          <Route path='calander' element={<Academic_Calander/>}/>
          <Route path='profile' element={<Profile/>}/>
          <Route path='settings' element={<Settings/>}/>
          </Route>
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
