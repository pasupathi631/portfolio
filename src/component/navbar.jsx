import React from "react";
import { BriefcaseBusiness, CircleUserRound, Download } from "lucide-react";

const Navbar = () => {
    const section = (id) => {
        document.getElementById(id)?.scrollIntoView({
            behaviour: "smooth",
        });

    }
    return (
        <div className="" >
            <div className="bg-white shadow-md flex justify-between items-center p-2 fixed w-full top-0 ">
                <div className="flex justify-between  p-2  mt-1 h-10  text-black 
            shadow shadow-blue-300 rounded-md ml-8">
                    <h1 className="flex justify-between items-center font-extrabold  ">
                        <CircleUserRound className="size-12 pr-2 flex" />PASUPATHI</h1>
                </div>
                <div className="flex justify-end gap-8 mr-2 ml-2 p-2">
                    <button onClick={() => section("About Me")} className=" hover:bg-gray-100 shadow shadow-blue-200 rounded-md outline-none p-2">About me</button>
                    <button onClick={() => section("Education")} className=" hover:bg-gray-100 shadow shadow-blue-200 rounded-md outline-none p-2">Education</button>
                    <button onClick={() => section("Intership")} className=" hover:bg-gray-100 shadow shadow-blue-200 rounded-md outline-none p-2">Intership</button>
                    <button onClick={() => section("Certificate")} className=" hover:bg-gray-100 shadow shadow-blue-200 rounded-md outline-none p-2">Certificate</button>
                    <button onClick={() => section("Technicalskill")} className=" hover:bg-gray-100 shadow shadow-blue-200 rounded-md outline-none p-2">Technical skill</button>
                     <button onClick={() => section("Contactme")} className=" hover:bg-gray-100 shadow shadow-blue-200 rounded-md outline-none p-2">Contact me</button>
                    <button className="flex justify-between items-center font-bold bg-blue-600 hover:bg-blue-500 p-2 rounded-lg text-white">
                        <Download className="size-8 pr-2 flex" />Get resume  </button>
                </div>
            </div>
        </div>
    );
};

export default Navbar;
