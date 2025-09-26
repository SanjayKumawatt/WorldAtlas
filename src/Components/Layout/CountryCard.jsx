import React from "react";
import { NavLink } from "react-router-dom";

function CountryCard({ country }) {

    const { flags, name, capital, region, population } = country;

    return (
        <div>
            <div className="relative w-[90%] p-5 rounded-3xl bg-[#0e0e0e] text-white overflow-hidden shadow-xl border border-white/10 mr-8 mb-5 ">
                <div className="absolute -top-1/2 -left-1/2 w-[200%] h-[200%] bg-gradient-to-tr from-white/20 via-transparent to-transparent rotate-45 pointer-events-none"></div>

                <div className="w-full overflow-hidden h-full bg-white">
                    <img src={flags.png} alt={name.common} className="h-30 w-full" />
                </div>
                <div className="mt-5">
                    <h1 className="text-xl mb-3">{name.common}</h1>
                    <p className="text-sm text-gray-400 mb-1">Population: <span className="text-gray-300">{population}</span></p>

                    <p className="text-sm text-gray-400  mb-1">Region: <span className="text-gray-300">{region}</span></p>

                    <p className="text-sm text-gray-400  mb-1">Capital: <span className="text-gray-300">{capital}</span></p>
                </div>
                <NavLink to={`/country/${name.common}`}>
                    <button>Read more</button>
                </NavLink>
            </div>
        </div>
    );
}

export default CountryCard;