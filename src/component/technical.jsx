import React from "react";
import { Eye, GraduationCap, ShieldUser } from "lucide-react"
const Technicalskill = () => {
    return (
        <div className=" m-4 p-4 py-20">

            <div className=" bg-slate-50 shadow shadow-blue-400 mt-2 p-5 flex justify-center rounded-2xl m-5  ">
                <h1 className="text-2xl font-bold"> Technical Skill</h1>
            </div>
            <div >
                <div className="grid grid-cols-8 gap-4 m-4 py-5 ">
                <div className="bg-sky-50 shadow shadow-blue-300 rounded-sm rounded-bl-3xl rounded-tr-4xl transition delay-150 duration-300 ease-in-out hover:-translate-y-1 hover:scale-110">
                 <div className="m-4 flex items-center  " >
                        <img src="./HTML5.png" alt="N/U " />
                    </div> 
                    <div className="flex justify-center ">
                    <p>HTML</p> 
                    </div> 
                    
                </div>
                <div className="bg-sky-50 shadow shadow-blue-300 rounded-sm rounded-bl-3xl rounded-tr-4xl transition delay-150 duration-300 ease-in-out hover:-translate-y-1 hover:scale-110">
                    <div className="m-4 flex items-center">
                        <img src="./CSS3.png" alt="N/U " />
                    </div>
                    <div className="flex justify-center">
                    <p>CSS</p>
                    </div>
                </div>
                <div className="bg-sky-50 shadow shadow-blue-300 rounded-sm rounded-bl-3xl rounded-tr-4xl transition delay-150 duration-300 ease-in-out hover:-translate-y-1 hover:scale-110">
                    <div className="m-4 flex items-center">
                        <img src="./JavaScript.png" alt="N/U " />
                    </div>
                    <div className="flex justify-center">
                    <p>Java Script</p>
                    </div>
                </div>
                <div className="bg-sky-50 shadow shadow-blue-300 rounded-sm rounded-bl-3xl rounded-tr-4xl transition delay-150 duration-300 ease-in-out hover:-translate-y-1 hover:scale-110">
                    <div className="m-4 flex items-center">
                        <img src="./React.png" alt="N/U " />
                    </div>
                     <div className="flex justify-center">
                    <p>React.js</p>
                    </div>
                </div>
                <div className="bg-sky-50 shadow shadow-blue-300 rounded-sm rounded-bl-3xl rounded-tr-4xl transition delay-150 duration-300 ease-in-out hover:-translate-y-1 hover:scale-110">
                    <div className="m-4 flex items-center">
                        <img src="./Tailwind CSS.png" alt="N/U " />
                    </div>
                     <div className="flex justify-center">
                    <p>Tailwind CSS</p>
                    </div>
                </div>
                <div className="bg-sky-50 shadow shadow-blue-300 rounded-sm rounded-bl-3xl rounded-tr-4xl transition delay-150 duration-300 ease-in-out hover:-translate-y-1 hover:scale-110">
                    <div className="m-4 flex items-center">
                        <img src="./Python.png" alt="N/U " />
                    </div>
                   <div className="flex justify-center">
                    <p>Python</p>
                    </div>
                </div>
                <div className="bg-sky-50 shadow shadow-blue-300 rounded-sm rounded-bl-3xl rounded-tr-4xl transition delay-150 duration-300 ease-in-out hover:-translate-y-1 hover:scale-110">
                    <div className="m-4 flex items-center">
                        <img src="./MySQL.png" alt="N/U " />
                    </div>
                     <div className="flex justify-center">
                    <p>SQL</p>
                    </div>
                </div>
                <div className="bg-sky-50 shadow shadow-blue-300 rounded-sm rounded-bl-3xl rounded-tr-4xl transition delay-150 duration-300 ease-in-out hover:-translate-y-1 hover:scale-110">
                    <div className="m-4 flex items-center">
                        <img src="./Git.png" alt="N/U " />
                    </div>
                     <div className="flex justify-center">
                    <p>Git & GitHub</p>
                    </div>
                </div>
            </div>
            </div>
        </div>


    );
};
export default Technicalskill;