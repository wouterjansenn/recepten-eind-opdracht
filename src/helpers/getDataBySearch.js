import axios from "axios";
import.meta.env


async function getDataBySearch(search, diet, intolerances, type) {
    try {
        const response = await axios.get('https://api.spoonacular.com/recipes/complexSearch',
            {
                params: {
                    query: search,
                    addRecipeInformation: true,
                    apiKey: import.meta.env.VITE_API_KEY,
                    diet: diet,
                    intolerances: intolerances,
                    type: type
                }
            }
        )
        return response.data.results
    } catch (e) {
        throw e
    }
}


export default getDataBySearch