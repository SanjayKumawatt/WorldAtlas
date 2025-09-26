import React, { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import menu_icon from "../../assets/menu_icon_dark.svg"
import close_icon from "../../assets/close_icon.svg"

function Headers() {
    const [sideBarOpen, setSideBarOpen] = useState(false);

    useEffect(() => {
        if (sideBarOpen) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "auto";
        }
        return () => {
            document.body.style.overflow = "auto";
        };

    }, [sideBarOpen])

    // 🛑 Screen resize handle
    useEffect(() => {
        function handleResize() {
            if (window.innerWidth >= 768) {
                setSideBarOpen(false); // desktop me hamesha close
            }
        }

        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, []);


    return (
        <div className="px-[10%] py-[2%] bg-[#202020] h-20 items-center">
            <div className="flex justify-between items-center h-full ">
                <NavLink to={"/"}>
                    <h1 className="text-3xl">WorldAtlas</h1>
                </NavLink>
                <ul className="md:visible flex gap-10 max-sm:hidden ">
                    <li><NavLink to={"/"}>Home</NavLink></li>
                    <li><NavLink to={"/about"}>About</NavLink></li>
                    <li><NavLink to={"/country"}>Country</NavLink></li>
                    <li><NavLink to={"/contact"}>Contact</NavLink></li>
                </ul>
                <img src={menu_icon} className="md:hidden sm:hidden lg:hidden max-sm:visible" onClick={() => { setSideBarOpen(true) }} alt="" />
            </div>
            <div className={`${sideBarOpen ? "max-sm:w-[50%] bg-white text-black max-sm:fixed top-0 right-0 h-screen  flex flex-col transition-all z-50 " : "sm:w-0  md:w-0 lg:w-0 overflow-hidden"}`} >

                <img src={close_icon} alt="" className={`${sideBarOpen ? " max-sm:w-8 absolute right-6 top-6  " : " md:w-0 lg:0 md:hidden lg:hidden sm:hidden sm:w-0 cursor-pointer"}`} onClick={() => { setSideBarOpen(false) }} ></img>

                <div className="text-black mt-16">
                    <ul className={`${sideBarOpen ? " max-sm:visible flex flex-col text-xl p-3 " : "md:hidden sm:hidden text-black font-bold "} `}>
                        <li className="mb-2"><NavLink to={"/"} onClick={() => { setSideBarOpen(false) }}>Home</NavLink></li>
                        <li className="mb-2"><NavLink to={"/about"} onClick={() => { setSideBarOpen(false) }}>About</NavLink></li>
                        <li className="mb-2"><NavLink to={"/country"} onClick={() => { setSideBarOpen(false) }}>Country</NavLink></li>
                        <li className="mb-2"><NavLink to={"/contact"} onClick={() => { setSideBarOpen(false) }}>Contact</NavLink></li>
                    </ul>
                </div>
            </div>



        </div>
    );
}

export default Headers;