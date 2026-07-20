import React from "react";
import { Eye, GraduationCap, ShieldUser } from "lucide-react"
const Certificate = () => {
    return (

        <div className="  flex justify-between gap-15 m-4 p-4 ">

            <div className=" ">
                <div className=" bg-sky-50 shadow shadow-blue-300 rounded-2xl text-center mt-1.5 ">
                    <h1 className="font-bold text-2xl text-blue-300">MY CERTIFICATE</h1>
                </div>
                <div className="flex justify-between">
                    <p className=" m-10 w-72 text-lg text-gray-500">Successfully completed a professional certification, strengthening my technical expertise through hands-on learning, practical projects, and continuous skill development.</p>
                </div>
            </div>


            <div className="  grid grid-cols-3  gap-6 p-3 ">
                <div className="bg-sky-50 shadow shadow-blue-300 rounded-2xl transition delay-150 duration-300 ease-in-out hover:-translate-y-1 hover:scale-110">
                    <div className="m-4 flex items-center">
                        <img src="./c1.jpg" alt="N/U " />
                    </div>
                    <p className="flex justify-center text-xl font-bold">Data Science Course</p>
                    <p className="flex justify-center">Nasscom Foundation</p>
                    <div className="ml-5">
                        <button className="bg-blue-500  hover:bg-blue-600 text-white px-5 py-1.5 
                        rounded-lg flex justify-center items-center transition  m-8 ">
                            <Eye className="size-6 flex  pr-2 " /> view certificate</button></div>

                </div>
                <div className="bg-sky-50 shadow shadow-blue-300  rounded-2xl transition delay-150 duration-300 ease-in-out hover:-translate-y-1 hover:scale-110">
                    <div className="m-4 flex items-center">
                        <img src="./c1.jpg" alt="N/U " />
                    </div>
                    <p className="flex justify-center text-xl font-bold">Data Science Course</p>
                    <p className="flex justify-center">Gradtwin Services Private Limited</p>
                    <div className="ml-5">
                        <button className="bg-blue-500  hover:bg-blue-600 text-white px-5 py-1.5 rounded-lg flex justify-center items-center transition  m-8 ">
                            <Eye className="size-6 flex  pr-2 " /> view certificate</button></div>

                </div>
                <div className="bg-sky-50 shadow shadow-blue-300 rounded-2xl transition delay-150 duration-300 ease-in-out hover:-translate-y-1 hover:scale-110">
                    <div className="m-4 flex items-center">
                        <img src="./c1.jpg" alt="N/U " />
                    </div>
                    <p className="flex justify-center text-xl font-bold">Front-End Developer</p>
                    <p className="flex justify-center ">IVW Technology Solutions-(Present) </p>
                    <div className="ml-5">
                        <button className="bg-blue-500  hover:bg-blue-600 text-white px-5 py-1.5 rounded-lg flex justify-center items-center transition  m-8 ">
                            <Eye className="size-6 flex  pr-2 " /> view certificate</button></div>

                </div>

            </div>


        </div>
    );
};
export default Certificate;