import React from "react";
import CountryData from "../Components/api/CountryData.json"

function About() {
    return (
        <div className="px-[10%] py-[5%] flex flex-col justify-center items-center " >
            <h1 className="text-center text-4xl w-[50%] max-sm:text-3xl max-sm:w-[100%]">Here are the Interesting Facts we're proud of</h1>
            <div className="grid md:grid-cols-3 mt-10 max-sm:grid-cols-1 sm:grid-cols-2">
                {CountryData.map((elem, index) => (
                    <div key={index} className="relative w-[90%] p-5 rounded-3xl bg-[#0e0e0e] text-white overflow-hidden shadow-xl border border-white/10 mr-8 mb-5 ">
                        {/* shining overlay */}
                        <div className="absolute -top-1/2 -left-1/2 w-[200%] h-[200%] bg-gradient-to-tr from-white/20 via-transparent to-transparent rotate-45"></div>

                        {/* content */}
                        <h2 className="text-lg font-semibold relative z-10">{elem.countryName}</h2>
                        <p className="text-sm mt-2 relative z-10">
                            <span className="font-medium">Capital:</span> {elem.capital}
                        </p>
                        <p className="text-sm mt-1 relative z-10">
                            <span className="font-medium">Population:</span> {elem.population}
                        </p>
                        <p className="text-sm mt-1 relative z-10">
                            <span className="font-medium">Interesting Fact:</span> {elem.interestingFact}
                        </p>
                    </div>


                ))}
            </div>

        </div>
    );
}

export default About;