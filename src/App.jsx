import React from 'react'
import { createBrowserRouter, createRoutesFromElements, Route, RouterProvider } from 'react-router'
import Register from './pages/Register'
import Login from './pages/Login'
import { ToastContainer } from 'react-toastify'

const App = () => {
  const myRoute = createBrowserRouter(createRoutesFromElements(
    <Route>
      <Route path='/' element={<Register/>}/>
      <Route path='/login' element={<Login/>}/>
      






    </Route>
  ))

return (
    <>
    <ToastContainer />
    <RouterProvider router={myRoute}/>
    </>
  )
}

export default App
