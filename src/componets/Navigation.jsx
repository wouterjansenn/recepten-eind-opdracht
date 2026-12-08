import React from "react";
import {NavLink} from 'react-router-dom'

function Navigation() {
    return (
        <>
            <nav>
                <ul>
                    <li><NavLink to="/">Homepage</NavLink></li>
                </ul>
            </nav>
        </>
    )
}

export default Navigation