import React, { useEffect, useState } from "react";
import { getCoutryData } from "./postApi";
import { useTransition } from "react";
import CountryCard from "../Layout/CountryCard";
import Loader from "../UI/Loader";
import SearchFilter from "../UI/SearchFilter";

function Countries() {

    const [countries, setCountries] = useState([]);
    const [isPending, startTransition] = useTransition();

    const [search, setSearch] = useState();

    // Here is the main logic

    const searchCountry = (country) => {
        if (search) {
            return country.name.common.toLowerCase().includes(search.toLowerCase());
        }return true;
    }

    const filterCountries = countries.filter((country) => searchCountry(country))



    useEffect(() => {
        async function fetchData() {
            try {
                const response = await getCoutryData();
                startTransition(() => {
                    setCountries(response.data);
                })

            } catch (error) {
                console.error("Error fetching countries:", error);
            }
        }
        fetchData();
    }, [])


    return (
        <div className="flex flex-col items-center ">
            <SearchFilter search={search} setSearch={setSearch} countries={countries} setCountries={setCountries} />
            {isPending && <Loader />}

            <div className="grid grid-cols-4 px-[10%] max-sm:grid-cols-1">
                {
                    filterCountries.map((country, index) => (
                        <CountryCard country={country} key={index} />
                    ))
                }
            </div>

        </div >
    );
}

export default Countries;