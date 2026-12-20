import React from "react";
import RecipeTile from "../../componets/RecipeTile.jsx";

function HomePage({recipes}){
    return(
    <>
        <div>
            <h1>Homepage</h1>
            <RecipeTile recipes={recipes}/>
        </div>
    </>
    )
}

export default HomePage