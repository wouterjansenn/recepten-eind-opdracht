import {useParams} from "react-router-dom";
import axios from "axios";
import React, {useEffect, useState} from "react";
import './FullRecipePage.css'

function FullRecipePage() {
    const {id} = useParams()
    const [fullRecipe, setFullRecipe] = useState()
    const [loading, toggleLoading] = useState(false)
    const [error, toggleError] = useState(false)

    useEffect(() => {
        async function getRecipeById() {
            try {
                toggleError(false)
                toggleLoading(true)
                const response = await axios.get(`https://api.spoonacular.com/recipes/${id}/information`,
                    {
                        params: {
                            apiKey: import.meta.env.VITE_API_KEY
                        }

                    })
                setFullRecipe(response.data)
                console.log(response.data)
            } catch (e) {
                console.error(e)
                toggleError(true)
            } finally {
                toggleLoading(false)
            }
        }

        void getRecipeById()
    }, [id]);

    return (
        <>
            {error ? <p className="error-message">Er is iets misgegaan, probeer het later opnieuw.</p>
                : loading ? <p>De gegevens worden opgehaald</p> :
                    <>
                        <h1>{fullRecipe?.title}</h1>
                        <p>{`${fullRecipe?.readyInMinutes} minuten`}</p>
                        <div className="full-recipe-image-wrapper">
                            <img src={fullRecipe?.image} alt={`image of ${fullRecipe?.title}`}/>
                        </div>
                        <p>{fullRecipe?.instructions}</p>
                        <ul>
                            {fullRecipe?.extendedIngredients.map((ingredient) => (
                                <li key={ingredient.id}>
                                    {ingredient.original}
                                </li>
                            ))}
                        </ul>
                    </>
            }
        </>
    )
}

export default FullRecipePage