import React from "react";
import './RecipeTile.css'
import {Link} from "react-router-dom";


function RecipeTile({recipes}) {
    const recipeInformation = recipes.map((recipe) => {
        return (
            <Link to={`/recept/${recipe.id}`}>
                <article key={recipe.id} className="recipe-article">
                    <div className="image-container">
                        <img src={recipe.image} alt={`picture of ${recipe.title}`}/>
                    </div>
                    <h4>{recipe.title}</h4>
                    <p>{recipe.readyInMinutes} min</p>
                </article>
            </Link>
        )
    })

    return (
        <>
            {recipeInformation}
        </>
    )
}

export default RecipeTile