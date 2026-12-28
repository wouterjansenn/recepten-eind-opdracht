import React from 'react'
import {useForm} from "react-hook-form";
import './SearchInputField.css'
import {useNavigate} from "react-router-dom";

function SearchInputField({onSearch, className, loading}) {
    const {register, handleSubmit, formState: {errors}} = useForm()
    const navigate = useNavigate()

    function handleSearch(data) {
        onSearch(data.search)
    }

    return (
        <>
            <form onSubmit={handleSubmit(handleSearch)}>
                <label htmlFor="search">
                    search
                </label>
                <input
                    type="text"
                    placeholder="wat wil je eten?"
                    {...register("search",
                        {
                            pattern: {
                                value: /^[a-zA-Z0-9\s]+$/,
                                message: 'speciale tekens zoals * & % zijn niet toegestaan'
                            }
                        })}
                />
                {errors.search && <p className="error-message">{errors.search.message}</p>}

                <button type="submit" disabled={loading} className={className}
                        onClick={() => navigate("/")}>Zoeken
                </button>
            </form>
        </>
    )
}

export default SearchInputField