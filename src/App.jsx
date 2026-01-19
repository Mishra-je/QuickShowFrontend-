import React from 'react'
import Navbar from './components/Navbar'
import { Routes,Route, useLocation } from 'react-router-dom'
import MovieDetails from './pages/MovieDetails'
import Movies from './pages/Movies'
import SeatLayout from './pages/SeatLayout'
import Home from './pages/Home.jsx'
import MyBooking from './pages/MyBooking.jsx'
import Favorite from './pages/Favorite.jsx'
import Footer from './components/Footer'
import { Toaster } from 'react-hot-toast'
// import { Layout } from 'lucide-react'
import Layout from './pages/Admin/Layout.jsx'
import DashBoard from './pages/Admin/DashBoard.jsx'
import AddShow from './pages/Admin/AddShow.jsx'
import ListShows from './pages/Admin/ListShows.jsx'
import ListBookings from './pages/Admin/ListBookings.jsx'
const App = () => {

  const isAdminRoute = useLocation().pathname.startsWith('/admin');


  return (
    <>
      <Toaster />
      {!isAdminRoute && <Navbar />}
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/movies' element ={<Movies />} />
        <Route path = '/movies/:id' element ={<MovieDetails />} />
        <Route path='/movies/:id/:date'  element = {<SeatLayout />} />
        <Route path='/my-bookings' element ={<MyBooking />} />
        <Route path = '/favorites' element ={<Favorite />} />


        {/* For admin
         */}
          <Route path='/admin/*' element={<Layout/>} >
            <Route index element={<DashBoard/>} />
            <Route path='add-shows' element={<AddShow/>} />
            <Route path='list-shows' element={<ListShows/>} />
            <Route path='list-bookings' element={<ListBookings/>} />
          </Route>



      </Routes>
     {!isAdminRoute && <Footer />}
    </>
  )
}

export default App