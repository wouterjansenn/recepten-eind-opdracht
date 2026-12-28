import './GetDataBySearch.css'
import axios from "axios";


async function GetDataBySearch(search) {
    try {
        const response = await axios.get('https://api.spoonacular.com/recipes/complexSearch',
            {
                params: {
                    query: search,
                    addRecipeInformation: true,
                    apiKey: "4c699abd50514374b19bf61ab415ff18"
                }
            }
        )
        return response.data.results
    } catch (e) {
        console.error(e)
    }
}


export default GetDataBySearch