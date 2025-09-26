import React from "react";
import { MdPlace } from "react-icons/md";
import { FaLinkedin } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import { NavLink } from "react-router-dom";
import Country from "../api/Countries";


function Footers() {
    return (
        <div >
            <div>
                {/* Top Div */}
                <div className="bg-[#181818] px-[10%] py-[1%] flex justify-between max-sm:flex max-sm:flex-col max-sm:gap-y-3 max-sm:justify-center">
                    <NavLink>
                        <div className="flex items-center gap-3 max-sm:border-b-1 max-sm:border-b-gray-500 max-sm:pb-3">
                            <MdPlace className="text-2xl text-blue-700" />
                            <div>
                                <h1 >Find us</h1>
                                <p className="text-sm text-gray-400">Jaipur, Rajasthan</p>
                            </div>
                        </div>
                    </NavLink>
                    <NavLink to={"https://www.linkedin.com/in/sanjay-kumawat-24479029a/"} target="_blank" rel="noopener noreferrer">
                        <div className="flex items-center gap-3.5  max-sm:border-b-1 max-sm:border-b-gray-500 max-sm:pb-3">
                            <FaLinkedin className="text-2xl text-blue-700" />
                            <div>
                                <h1>Follow us</h1>
                                <p className="text-sm text-gray-400 underline">Sanjay Kumawat</p>
                            </div>
                        </div>
                    </NavLink>
                    <NavLink to={"/contact"}>
                        <div className="flex items-center gap-3">
                            <MdEmail className="text-2xl text-blue-700" />
                            <div>
                                <h1>Mail us</h1>
                                <p>Click</p>
                            </div>
                        </div>
                    </NavLink>
                </div>

                {/* Bottom Div */}
                <div className="bg-[#202020] px-[10%] py-[0.5%] text-center max-sm:py-3">
                    <h1 className="text-sm font-semibold text-gray-300">Copyright 2025 &copy; Sanjay Kumawat - All Right Reserved.</h1>
                </div>

            </div>


        </div>
    );
}

export default Footers;