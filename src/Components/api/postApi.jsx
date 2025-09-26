import axios from "axios";
import React from "react";

const api = axios.create({
    baseURL: "https://restcountries.com/v3.1"
})

// HTTP GET METHOD

export function getCoutryData() {
    return (
        api.get("/all?fields=name,capital,population,region,flags")
    );
}
// HTTP GET METHOD for the individual country name



export function getCoutryIndividualData(name) {
    return (
        api.get(`/name/${encodeURIComponent(name)}?fullText=true&fields=name,population,region,subregion,capital,tld,currencies,languages,borders,flags`
        )
    );
}



// export default getCoutryData;