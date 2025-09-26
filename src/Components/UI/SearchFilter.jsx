import React from "react";
import Countries from "../api/Countries";

function SearchFilter({ search, setSearch, countries, setCountries }) {


    function handleSearch(e) {
        e.preventDefault();
        setSearch(e.target.value);
    }

    function sortCountries(value) {

        const sortCountry = [...countries].sort((a, b) => {
            return value === "asc" ? a.name.common.localeCompare(b.name.common) : b.name.common.localeCompare(a.name.common);
        });
        setCountries(sortCountry);

    }



    return (

        <div className="md:w-6xl px-[10%]  flex items-center justify-evenly mt-5 mb-8 max-sm:flex-col max-sm:justify-baseline max-sm:items-start max-sm:gap-3">
            <div className="relative  p-1 px-5 rounded-3xl bg-[#0e0e0e] text-white overflow-hidden shadow-xl border border-white/10 max-sm:w-full max-sm:block">
                <div className="absolute -top-1/2 -left-1/2 w-[200%] h-[200%] bg-gradient-to-tr from-white/20 via-transparent to-transparent rotate-45 pointer-events-none"></div>

                <input className="outline-none" type="text" placeholder="search" value={search} onChange={handleSearch} />
            </div>

            <div className="relative cursor-pointer  p-1 px-5 rounded-3xl bg-[#0e0e0e] text-white overflow-hidden shadow-xl border border-white/10">
                <div className="absolute -top-1/2 -left-1/2 w-[200%] h-[200%] bg-gradient-to-tr from-white/20 via-transparent to-transparent rotate-45 pointer-events-none"></div>

                <div onClick={() => sortCountries("asc")}>Asc</div>
            </div>


            <div className="relative  cursor-pointer p-1 px-5 rounded-3xl bg-[#0e0e0e] text-white overflow-hidden shadow-xl border border-white/10">
                <div className="absolute -top-1/2 -left-1/2 w-[200%] h-[200%] bg-gradient-to-tr from-white/20 via-transparent to-transparent rotate-45 pointer-events-none"></div>

                <div onClick={() => sortCountries("desc")}>Desc</div>
            </div>

        </div>

    );
}

export default SearchFilter;