import React from "react";
import { NavLink, useRouteError } from "react-router-dom";

function Errorpage() {
    const error = useRouteError();

    return (
        <div className="h-screen w-full flex items-center justify-center flex-col">
            <h1 className="text-4xl" style={{ color: "red" }}>Oops! An error occurred.</h1>
            {error && <p className="text-3xl">{error.data}</p>}
            <NavLink to={"/"}> <button>Go Back to Home</button> </NavLink>
        </div>
    );
}

export default Errorpage;