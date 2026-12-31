import React from "react";
import RecipeTile from "../../componets/RecipeTile.jsx";
import './HomePage.css'
import Button from "../../componets/Button.jsx";


function HomePage({recipes, error, loading, searched, onFilterChange, resetFilters, onFilter}) {
    return (
        <>
            <main className="inner-container">
                <article className="homePage-banner">
                    <div className="content-wrapper">
                        <h3>Wat eten we vandaag?</h3>
                        <p>Ontdek heerlijke recepten voor iedere gelegenheid.</p>
                    </div>
                </article>
                <div className="filter-buttons-box">
                    <Button
                        type={"button"}
                        buttonText={"Vegetarisch"}
                        className={"basic-button"}
                        onClickFunction={() => onFilterChange("diet", "vegetarian")}/>
                    <Button
                        type={"button"}
                        buttonText={"Gluten vrij"}
                        className={"basic-button"}
                        onClickFunction={() => onFilterChange("intolerances", "gluten")}/>
                    <Button
                        type={"button"}
                        buttonText={"Hoofdgerecht"}
                        className={"basic-button"}
                        onClickFunction={() => onFilterChange("type", "main course")}/>
                    <Button
                        type={"button"}
                        buttonText={"Voorgerecht"}
                        className={"basic-button"}
                        onClickFunction={() => onFilterChange("type", "appetizer")}/>
                    <Button
                        type={"button"}
                        buttonText={"Dessert"}
                        className={"basic-button"}
                        onClickFunction={() => onFilterChange("type", "dessert")}/>
                    <Button
                        type={"button"}
                        buttonText={"wis filters"}
                        className={"basic-button reset-filter-button"}
                        onClickFunction={() => resetFilters()}/>
                    <Button
                        type={"button"}
                        buttonText={"filters toepassen"}
                        className={"basic-button reset-filter-button"}
                        onClickFunction={() => onFilter()}/>
                </div>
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