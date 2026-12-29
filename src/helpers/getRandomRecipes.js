import axios from "axios";
import.meta.env

async function GetRandomRecipes() {
    try {
        const response = await axios.get('https://api.spoonacular.com/recipes/random',
            {
                params: {
                    apiKey: import.meta.env.VITE_API_KEY,
                    number: 10,
                }
            }
        )
        return response.data.recipes
    } catch (e) {
        console.error(e)
        throw e
    }
}

export default GetRandomRecipes