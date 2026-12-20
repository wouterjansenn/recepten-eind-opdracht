import './App.css'
import {Routes, Route} from 'react-router-dom';
import Navigation from "./componets/Navigation.jsx";
import HomePage from "./pages/homepage/HomePage.jsx";
import FavouritesPage from "./pages/favouritesPage/FavouritesPage.jsx";
import NotFoundPage from "./pages/NotFoundPage/NotFoundPage.jsx";
import {useState} from "react";
import GetDataBySearch from "./componets/GetDataBySearch.jsx";


function App() {
    const [recipes, getRecipes] = useState([])
    async function handleSearch(search) {
        const data = await GetDataBySearch(search);
        getRecipes(data);
    }
  return (
    <>
        <Navigation onSearch={handleSearch}/>
      <Routes>
          <Route path="/" element={<HomePage recipes={recipes}/>}/>
          <Route path="/favorieten" element={<FavouritesPage/>}/>
          <Route path="*" element={<NotFoundPage/>}/>
      </Routes>
    </>
  )
}

export default App
