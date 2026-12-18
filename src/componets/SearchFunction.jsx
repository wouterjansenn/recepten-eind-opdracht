import './SearchFunction.css'
import React, {useState} from 'react'
import axios from "axios";
import RecipeTile from "./RecipeTile.jsx";

function SearchFunction() {
    const [recipes, getRecipes] = useState([])

    async function getRecipeBySearch() {
        try {
            const response = await axios.get('https://api.spoonacular.com/recipes/complexSearch',
                {
                    params: {
                        query: "pasta",
                        apiKey: "4c699abd50514374b19bf61ab415ff18"
                    }
                }
            )
            getRecipes(response.data.results)
            console.log(response.data.results)
        } catch (e) {
            console.error(e)
        }
    }
    return (
        <>
            <main>
            <button type="button" onClick={getRecipeBySearch}>klik hier</button>
                <RecipeTile recipes={recipes}/>
            </main>
        </>
    )
}


export default SearchFunction