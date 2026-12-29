import React from "react";
import RecipeTile from "../../componets/RecipeTile.jsx";
import './HomePage.css'


function HomePage({recipes, error, loading, searched, onFilterChange}) {
    return (
        <>
            <main className="inner-container">
                <article className="homePage-banner">
                    <div className="content-wrapper">
                        <h3>Wat eten we vandaag?</h3>
                        <p>Ontdek heerlijke recepten voor iedere gelegenheid.</p>
                    </div>
                </article>
                <button onClick={() => onFilterChange("diet", "vegetarian")}> vega</button>
                {error ? <p className="error-message">Er is iets misgegaan, probeer het later opnieuw.</p>
                    : loading ? <p>De gegevens worden opgehaald</p>
                        : searched && recipes.length === 0 ? <p>Uw zoekterm heeft geen resultaten opgeleverd.</p>
                            : <>
                            <div className='recipe-wrapper'>
                            <RecipeTile recipes={recipes}/>
                            </div>
                            </>
                }
            </main>
        </>
    )
}

export default HomePage