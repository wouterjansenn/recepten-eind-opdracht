import React from "react";
import {NavLink} from 'react-router-dom'
import logo from '../assets/Logo-recepten.png'
import './Navigation.css'
import SearchInputField from "./SearchInputField.jsx";

function Navigation({onSearch}) {
    return (
        <>
            <header className="outer-container header-color">
                <div className="inner-container navigation-container">
                    <div className="image-wrapper">
                        <img src={logo} alt="company logo"/>
                    </div>
                    <nav>
                        <ul>
                            <li><NavLink className={({isActive}) => isActive ? 'active-menu-link' : 'default-menu-link'}
                                         to="/">Home</NavLink></li>
                            <li><NavLink className={({isActive}) => isActive ? 'active-menu-link' : 'default-menu-link'}
                                         to="/favorieten">favorieten</NavLink></li>
                        </ul>
                        <div className="search-field">
                        <input type="text"
                        placeholder="Wat wil je eten?"
                        />
                        <button className="search-button" type="submit">zoeken</button>

                        </div>
                        <SearchInputField onSearch={onSearch}/>
                    </nav>
                </div>
            </header>
        </>
    )
}

export default Navigation