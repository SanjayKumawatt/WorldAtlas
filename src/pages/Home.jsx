import React from "react";
import { FaLongArrowAltRight } from "react-icons/fa";
import world from "../../public/world.png"
import About from "./About";

function Home() {
    return (
        <div>
            <div className="container md:grid md:grid-cols-2 md:gap-x-10 sm:grid sm:grid-cols-2 sm:gap-x-10 px-[10%] py-[5%] max-sm:flex flex-col-reverse gap-5   w-[100%] ">
                {/* Left */}
                
                <div className="max-sm:text-center max-sm:flex max-sm:flex-col max-sm:justify-center max-sm:items-center w-[100%] sm:w-[100%]">
                    <h1 className="md:text-5xl max-sm:text-3xl sm:text-2xl max-sm:mb-3 max-sm:text-center">Explore the World, One Country at a Time</h1>
                    <p className="md:mt-5 text-gray-300 sm:mt-5">Discover the history, culture, and beauty of every nation. Sort,search, and filter through countries to find the details you need.</p>
                    <button>Start Exploring <FaLongArrowAltRight/> </button>
                    
                </div>

                {/* right */}

                <div className="w-[100%] ">
                    <img src={world} alt="" className="md:w-full md:h-full md:object-contain sm:w-full sm:h-full sm:object-contain" />
                </div>

            </div>
            <About/>
        </div>
    );
}

export default Home;