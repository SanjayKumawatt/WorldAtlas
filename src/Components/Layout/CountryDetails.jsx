import React, { useEffect, useState, useTransition } from "react";
import { NavLink, useParams } from "react-router-dom";
import { getCoutryIndividualData } from "../api/postApi";
import Loader from "../UI/Loader";


function CountryDetails() {
    const params = useParams();

    const [country, setCountry] = useState({});
    const [isPending, startTransition] = useTransition();


    useEffect(() => {
        async function fetchData() {
            try {
                const response = await getCoutryIndividualData(params.id);
                startTransition(() => {
                    if (response.status === 200) {
                        console.log(response)
                        setCountry(response.data[0]);
                    }
                })

            } catch (error) {
                console.error("Error fetching countries:", error);
            }
        }
        fetchData();
    }, [params.id])




    return (
        <div>
            {isPending && <Loader />}
            <div className="px-[10%] py-[2%]">
                <div className="relative w-full min-h-100 p-5 rounded-3xl bg-[#0e0e0e] text-white overflow-hidden shadow-xl border border-white/10  grid grid-cols-2 gap-10 max-sm:grid-cols-1 ">
                    <div className="absolute -top-1/2 -left-1/2 w-[200%] h-[200%] bg-gradient-to-tr from-white/20 via-transparent to-transparent rotate-45 pointer-events-none"></div>

                    {/* LEFT */}
                    <div className="flex items-center justify-center">
                        <img src={country?.flags?.svg} alt={country?.name?.common} className="h-1/2" />
                    </div>

                    {/* RIGHT */}

                    <div>
                        <h1 className="text-2xl text-shadow-2xs text-shadow-gray-100 mb-5">{country?.name?.official}</h1>
                        <p className="text-sm text-gray-400 mb-3 max-sm:text-lg">Capital: <span className="text-gray-300">{country?.capital && country.capital.join(", ")}</span></p>


                        <p className="text-sm text-gray-400 mb-3  max-sm:text-lg">Native Names: <span className="text-gray-300">{
                            country?.name?.nativeName && Object.values(country.name.nativeName)
                                .map((lang) => lang.official)
                                .join(", ")
                        }</span></p>

                        <p className="text-sm text-gray-400 mb-3 max-sm:text-lg">Population: <span className="text-gray-300">{country?.population}</span></p>

                        <p className="text-sm text-gray-400 mb-3 max-sm:text-lg">Region: <span className="text-gray-300">{country?.region}</span></p>

                        <p className="text-sm text-gray-400 mb-3 max-sm:text-lg">Sub Region: <span className="text-gray-300">{country?.subregion}</span></p>

                        <p className="text-sm text-gray-400 mb-3 max-sm:text-lg">Top Level Domain: <span className="text-gray-300">{country?.tld}</span></p>

                        <p className="text-sm text-gray-400 mb-3 max-sm:text-lg">Currencies: <span className="text-gray-300">{
                            country?.currencies && Object.values(country.currencies).map((curr) => `${curr.symbol} ${curr.name}`).join(", ")
                        }</span></p>
                        <p className="text-sm text-gray-400 mb-3 max-sm:text-lg">Languages: <span className="text-gray-300">{
                            country?.currencies && Object.values(country.languages).join(", ")
                        }</span></p>


                        <NavLink to={"/country"} className={"absolute bottom-3 right-5 max-sm:relative max-sm:flex max-sm:justify-center "} >
                            <button>Go Back</button>
                        </NavLink>
                    </div>



                </div>
            </div>
        </div>
    );
}

export default CountryDetails;