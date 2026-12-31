import './App.css'
import {Routes, Route} from 'react-router-dom';
import Navigation from "./componets/Navigation.jsx";
import HomePage from "./pages/homepage/HomePage.jsx";
import FavouritesPage from "./pages/favouritesPage/FavouritesPage.jsx";
import NotFoundPage from "./pages/NotFoundPage/NotFoundPage.jsx";
import {useEffect, useState} from "react";
import getDataBySearch from "./helpers/getDataBySearch.js";
import React from "react";
import getRandomRecipes from "./helpers/getRandomRecipes.js";
import FullRecipePage from "./pages/FullRecipePage/FullRecipePage.jsx";

function App() {
    const [recipes, getRecipes] = useState([])
    const [loading, toggleLoading] = useState(false)
    const [error, toggleError] = useState(false)
    const [searched, toggleSearched] = useState(false)
    const [filters, setFilters] = useState({
        diet: "",
        intolerances: "",
        type: ""
    })
    console.log(filters)

    function handleFilters(filterName, value) {
        setFilters({
            ...filters,
            [filterName]: value
        })
    }

    function resetFilters() {
        setFilters({
            "diet": "",
            "intolerances": "",
            "type": ""
        })

    }

    useEffect(() => {
        async function fetchRecipes() {
            try {
                toggleError(false)
                toggleLoading(true)
                const data = await getRandomRecipes()
                getRecipes(data)
            } catch (e) {
                console.error(e)
                toggleError(true)
            }
            finally {
                toggleLoading(false)
            }
        }

        void fetchRecipes()
    }, []);

    async function handleSearch(search) {
        try {
            toggleError(false)
            toggleLoading(true)
            toggleSearched(true)
            const data = await getDataBySearch(search,
                filters.diet,
                filters.intolerances,
                filters.type)
            getRecipes(data)
            console.log(data)
        } catch (e) {
            console.error(e)
            toggleError(true)
        } finally {
            toggleLoading(false)
        }
    }

    return (
        <>
            <Navigation onSearch={handleSearch} loading={loading}/>
            <Routes>
                <Route path="/"
                       element={<HomePage recipes={recipes} error={error} loading={loading} searched={searched}
                                          onFilterChange={handleFilters} resetFilters={resetFilters} onFilter={handleSearch}/>}/>
                <Route path="/favorieten" element={<FavouritesPage/>}/>
                <Route path="/recept/:id" element={<FullRecipePage/>}/>
                <Route path="*" element={<NotFoundPage/>}/>
            </Routes>
        </>
    )
}

export default App
