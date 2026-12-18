import './GetDataBySearch.css'
import React, {useState} from 'react'
import axios from "axios";
import {useForm} from "react-hook-form";
import RecipeTile from "./RecipeTile.jsx";

function GetDataBySearch() {
    const [recipes, getRecipes] = useState([])
    const {register, handleSubmit} = useForm()

    async function getRecipeBySearch(data) {
        try {
            const response = await axios.get('https://api.spoonacular.com/recipes/complexSearch',
                {
                    params: {
                        query: data.search,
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
            <div>
                <form onSubmit={handleSubmit(getRecipeBySearch)}>
                    <label htmlFor="search">
                        search
                        <input
                            type="text"
                            placeholder="wat wil je eten?"
                            {...register("search")}
                        />
                    </label>
                    <button type="submit">Zoeken</button>
                </form>
                <RecipeTile recipes={recipes}/>
            </div>

        </>
    )
}


export default GetDataBySearch