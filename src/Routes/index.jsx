import React from "react"
import { Route, Routes} from "react-router-dom"
import {publicRoutes, authProtectedRoutes} from "./Routes"
import {AuthProtected} from "./AuthProtected.jsx"
import MainLayout from '../Layout/Layout/MainLayout.jsx'
import NonAuthLayout from '../Layout/NonAuthLayout.jsx'

const Index = () => {
  return (
    <Routes>

      {/* Public routes */}
      <Route element={<NonAuthLayout />}> 
        {publicRoutes.map((route, idx) => (
          <Route
            key={idx}
            path={route.path}
            element={route.component}  
          />
        ))}
      </Route>

      {/* Protected routes */}
      <Route element={<AuthProtected><MainLayout /></AuthProtected>}>  
        {authProtectedRoutes.map((route, idx) => (
          <Route
            key={idx}
            path={route.path}
            element={route.component} 
          />
        ))}
      </Route>

    </Routes>
  );
}

export default Index;