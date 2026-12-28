import React from "react";
import RecipeTile from "../../componets/RecipeTile.jsx";
import './HomePage.css'

function HomePage({recipes, error}){
    return(
    <>
        {error ? <p className="error-message">er is iets misgegaan, probeer het later opnieuw.</p> :
        <main className="outer-container">
            <div className="inner-container homePage-inner-container">
            <RecipeTile recipes={recipes}/>
            </div>
        </main>
        }
    </>
    )
}

export default HomePage