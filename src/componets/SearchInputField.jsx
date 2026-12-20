import React from 'react'
import {useForm} from "react-hook-form";

function SearchInputField({onSearch}){
    const {register, handleSubmit} = useForm()
    function handleSearch(data){
        onSearch(data.search)
    }
    return (
        <>
            <form onSubmit={handleSubmit(handleSearch)}>
                <label htmlFor="search">
                    search
                    <input
                        type="text"
                        placeholder="wat wil je eten?"
                        {...register("search")}
                    />
                </label>
                <button type="submit">Zoeken</button>
            </form>
        </>
    )
}

export default SearchInputField