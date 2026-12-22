import React from "react";
import RecipeTile from "../../componets/RecipeTile.jsx";

function HomePage({recipes, error}){
    return(
    <>
        {error ? <p className="error-message">er is iets misgegaan, probeer het later opnieuw.</p> :
        <div>
            <h1>Homepage</h1>
            <RecipeTile recipes={recipes}/>
        </div>
        }
    </>
    )
}

export default HomePage