import React from "react";
import "./Loader.css";


function Loader() {
    return (
        <div className="fixed top-0 left-0 w-full h-full flex items-center justify-center bg-black/50 backdrop-blur-sm z-50">
            <div className="loader"></div>
        </div>
    );
}

export default Loader;