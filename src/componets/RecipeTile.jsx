import React from "react";
import './RecipeTile.css'


function RecipeTile({recipes}) {
    const recipeInformation = recipes.map((recipe) => {
        return (
                <article key={recipe.id} className="recipe-article">
                    <div className="image-container">
                    <img src={recipe.image} alt={`picture of ${recipe.title}`}/>
                    </div>
                    <h4>{recipe.title}</h4>
                    <p>{recipe.readyInMinutes} min</p>
                </article>
        )
    })

    return (
        <>
            {recipeInformation}
        </>
    )
}

export default RecipeTile