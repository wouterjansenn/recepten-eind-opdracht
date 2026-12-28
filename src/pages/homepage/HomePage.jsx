import React from "react";
import RecipeTile from "../../componets/RecipeTile.jsx";
import './HomePage.css'


function HomePage({recipes, error, loading, searched}) {
    return (
        <>
            {error ? <p className="error-message">er is iets misgegaan, probeer het later opnieuw.</p>
                : loading ? <p>De gegevens worden opgehaald</p>
                    : searched && recipes.length === 0  ? <p>Uw zoekterm heeft geen resultaten opgeleverd.</p>
                    : <main>
                        <h1>Homepage</h1>
                        <RecipeTile recipes={recipes}/>
                    </main>
            }
        </>
    )
}

export default HomePage