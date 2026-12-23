import { Route, Routes } from 'react-router'
import './App.css'
import Home from './pages/Home'
import About from './pages/About'
import List from './pages/List'
import Navbar from './components/Navbar'
import Product from './pages/Product'
import ListOutlet from './pages/ListOutlet'
import Login from './pages/Login'
import Order from './pages/Order'

function App() {

  return (
    <>
      <Navbar />
      <Routes>
        <Route index element={<Home />} />
        <Route path='about' element={<About />} />

        <Route path='products' element={<List />} />
        <Route path='products/:id' element={<Product />} />

        <Route path='special-products' element={<ListOutlet />}        >
          {/* <Route index element={<ListOutlet />} /> */}
          <Route path=':id' element={<Product />} />
        </Route>

        <Route path='login' element={<Login />} />
        <Route path='order' element={<Order />} />

        {/* * - שאר הכתובות שלא הוגדרו */}
        <Route path='*' element={<h1>404 - page not found</h1>} />
      </Routes>
    </>
  )
}

export default App
