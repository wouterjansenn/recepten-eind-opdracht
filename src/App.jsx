import './App.css'
import {Routes, Route} from 'react-router-dom';
import Navigation from "./componets/Navigation.jsx";
import HomePage from "./pages/homepage/HomePage.jsx";
import FavouritesPage from "./pages/FavouritesPage.jsx";
import NotFoundPage from "./pages/NotFoundPage.jsx";

function App() {
  return (
    <>
        <Navigation/>
      <Routes>
          <Route path="/" element={<HomePage/>}/>
          <Route path="/favorieten" element={<FavouritesPage/>}/>
          <Route path="*" element={<NotFoundPage/>}/>
      </Routes>
    </>
  )
}

export default App
