import React from "react";


function RecipeTile({recipes}) {
    const recipeInformation = recipes.map((recipe) => {
        return (
                <article key={recipe.id}>
                    <h4>{recipe.title}</h4>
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