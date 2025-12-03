import Footer from "./Components/Footer"
import Header from "./Components/Header"
import { Outlet } from "react-router-dom"
import ModalView from "./Components/ModalView"

function App() {


  return (
    <div>
      <Header />
      <Outlet />
      <Footer />
      <ModalView />
    </div>
  )
}

export default App
