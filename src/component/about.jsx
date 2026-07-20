import React from "react";
import { Send, Unplug } from "lucide-react";
const about = () => {
    return (
        <div>
            <div className="grid grid-cols-2 gap-6 py-30 m-4 ">

                {/* card 1 */}
                <div className=" shadow shadow-blue-400 rounded-2xl">

                    {/* grid box about */}
                    <div className="  flex justify-baseline
                          text-2xl  rounded-2xl
                          p-2  shadow shadow-blue-300  ">

                        <div className="font-bold rounded-2xl p-2 shadow shadow-blue-300  text-blue-400-amber-200 decoration-0">
                            <h2 className="ml-2 flex justify-between items-center transition ">
                                <Unplug className="size-8 flex  pr-2 " />Frontend Developer</h2>
                        </div>
                    </div>

                    {/* grid in image */}
                    <div className="flex justify-between items-center p-5 mt-10 ">
                        <div className="m-4 flex items-center">
                            <img src="./pasu.jpeg" alt="N/U" className="rounded-full size-50 w-55  shadow shadow-gray-700 " />
                        </div>
                        <div className="m-5 rounded-2xl shadow shadow-blue-400 bg-slate-50 mt-0.5">
                            <div className=" rounded-2xl flex p-2 shadow shadow-blue-300 bg-slate-50">
                                <h1 className="font-bold pl-2">Hi, I'm Pasupathi 👋<br />
                                    Frontend Developer</h1></div>
                            <p className="text-sm text-gray-600 p-5 flex items-center ">Building clean, responsive, and interactive web applications with React.js.
                            </p>
                            <div className="">
                                <button className="bg-blue-600 hover:bg-blue-500 text-white px-4 py-1.5 rounded-lg flex justify-between items-center transition
                                ml-4 mb-2">
                                    <Send className="size-6 flex  pr-2" />Hire Me</button>
                            </div>

                        </div>
                    </div>

                </div>
                <div className="bg-slate-50-300 shadow shadow-blue-400 rounded-2xl">
                    <div className=" h-70 p-2 rounded-2xl">
                        <div className="bg-slate-50 shadow shadow-blue-300 text-blue-300 rounded-2xl p-3 mt-0 ">

                            <h1 className="font-bold pl-2 ">About Me</h1>
                        </div>
                        <div className="bg-slate-50  mt-15 rounded-2xl p-3 m-3 text-gray-600 shadow shadow-blue-300 ">
                            <p className="indent-8 text-md">I’m Pasupathi, a passionate Frontend Developer and recent MCA graduate with a strong interest in building modern, responsive, and user-friendly web applications. I enjoy transforming ideas into interactive digital experiences using React.js, JavaScript, HTML, CSS, and Tailwind CSS. I continuously improve my skills by learning new technologies and building real-world projects. I’m eager to contribute to innovative teams, solve challenging problems, and grow as a professional software developer.</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>

    );
};
export default about;