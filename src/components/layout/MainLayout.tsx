import { Outlet } from "react-router"
import { Navbar } from "./Nav"
import { Footer } from "./Footer"



function MainLayout() {
  return (
    <div className="">
        <Navbar/>
        <Outlet/>
        <Footer/>
      
    </div>
  )
}

export default MainLayout