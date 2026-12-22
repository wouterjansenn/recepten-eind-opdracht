import './App.css'
import {Routes, Route} from 'react-router-dom';
import Navigation from "./componets/Navigation.jsx";
import HomePage from "./pages/homepage/HomePage.jsx";
import FavouritesPage from "./pages/favouritesPage/FavouritesPage.jsx";
import NotFoundPage from "./pages/NotFoundPage/NotFoundPage.jsx";
import {use, useState} from "react";
import GetDataBySearch from "./componets/GetDataBySearch.jsx";


function App() {
    const [recipes, getRecipes] = useState([])
    const [loading, toggleLoading] = useState(false)
    const [error, toggleError] = useState(false)
    async function handleSearch(search) {
        toggleLoading(true)
        toggleError(false)
        try {
            const data = await GetDataBySearch(search);
            getRecipes(data);
            console.log(data)
        }
        catch(e) {
            console.error(e)
            toggleError(true)
        }
        finally {
            toggleLoading(false)
        }
    }
  return (
    <>
        <Navigation onSearch={handleSearch} loading={loading}/>
      <Routes>
          <Route path="/" element={<HomePage recipes={recipes} error={error} loading={loading}/>}/>
          <Route path="/favorieten" element={<FavouritesPage/>}/>
          <Route path="*" element={<NotFoundPage/>}/>
      </Routes>
    </>
  )
}

export default App
