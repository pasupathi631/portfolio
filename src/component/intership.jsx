import React from "react";
import { GraduationCap, ShieldUser } from "lucide-react"
const Intership = () => {
    return (
        <section id="Intership"  className=" py-10">
            <div  className=" grid grid-cols-1  m-4 p-4
          shadow shadow-blue-400 rounded-2xl outline-none  ">

                <div className="text-2xl  rounded-2xl flex justify-center 
                            shadow shadow-blue-300 h-20 ">
                    <div className="shadow shadow-blue-400 rounded-2xl m-4 w-40 flex justify-center" >
                        <h1 className=" flex justify-center items-center font-bold text-2xl ">Intership</h1>
                    </div>
                </div>
                <div className="flex justify-center m-8 gap-20 rounded-2xl">
                    <div className="shadow shadow-blue-300 p-5 rounded-2xl ">
                        <div className="flex justify-center">
                            <ShieldUser className="text-blue-500  size-15 p-1 rounded-full border-2 border-blue-500 mb-2" />
                        </div>
                        <p className="flex justify-center text-2xl font-bold">Data Science Course</p>
                        <p className="flex justify-center">Nasscom Foundation</p>
                        <p className="flex justify-center">St. Joseph's College of Arts & Science</p>
                        <p className="flex justify-center">Feb-2024 - Apr-2024</p>
                    </div>
                    <div className="shadow shadow-blue-300 p-5 rounded-2xl ">
                        <div className="flex justify-center">
                            <ShieldUser className="text-blue-500    size-15 p-1 rounded-full border-2 border-blue-500 mb-2 " />
                        </div>
                        <p className="flex justify-center text-2xl font-bold">Data Science Course</p>
                        <p className="flex justify-center">Gradtwin Services (OPC) Private Limited</p>
                        <p className="flex justify-center">Meenakshi College of Engineering</p>
                        <p className="flex justify-center">Jan-2026 - June-2026</p>
                    </div>
                    <div className="shadow shadow-blue-300 p-5 rounded-2xl ">
                        <div className="flex justify-center"> <ShieldUser className="text-blue-500    size-15 p-1 rounded-full border-2 border-blue-500 mb-2 " />
                        </div>
                        <p className="flex justify-center text-2xl font-bold">Front-End Developer </p>
                        <p className="flex justify-center"> IVW Technology Solutions Private Limited</p>
                        <p className="flex justify-center">July-2026 - Present</p>
                    </div>
                </div>

            </div>
</section>

    );
};
export default Intership;