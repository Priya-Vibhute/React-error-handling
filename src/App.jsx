import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import {createBrowserRouter,RouterProvider} from 'react-router-dom'
import Layout from './components/common/Layout'
import Home from './components/Home'
import Register from './components/Register'
import Login from './components/Login'
import FormHandling1 from './components/FormHandling1'
import FormHandling2 from './components/FormHandling2'
import ReducerExample from './components/ReducerExample'
import RefExample from './components/RefExample'
import A from './components/A'
import {ErrorBoundary} from 'react-error-boundary'

const routes=createBrowserRouter([{
  path:"",
  element:<Layout/>,
  children:[
    {
      index:true,
      element:<Home/>
    },
    {
      path:"register",
      element:<Register/>
    },
    {
      path:"login",
      element:<Login/>
    },
    {
      path:"form-handling-1",
      element:<FormHandling1/>
    },
    {
      path:"form-handling-2",
      element:<FormHandling2/>
    },
    {
      path:"reducer-example",
      element:<ReducerExample/>
    },
    {
      path:'use-ref',
      element:<RefExample/>
    },
    {
      path:'error-example',
      element:<ErrorBoundary fallback={<h1>Something went wrong</h1>}><A/></ErrorBoundary>
    }
  ]
  

}])

function App() {

  return (
    <>
      <ErrorBoundary fallback={<><h1>Something went wrong</h1></>}>
        <RouterProvider router={routes}></RouterProvider>
      </ErrorBoundary>
    </>
  );
}

export default App
