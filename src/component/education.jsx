import React from "react";
import { GraduationCap } from "lucide-react"
const Education = () => {
  return (
    <div className=" ">
      <div className=" grid grid-cols-1 m-4 p-4
          shadow shadow-blue-400 rounded-2xl outline-none  ">
        <div className="  ">
          <div className="text-2xl  rounded-2xl flex justify-center 
                            shadow shadow-blue-300 h-20 ">
            <div className="shadow shadow-blue-400 rounded-2xl m-4 w-40 flex justify-center " >
              <h1 className=" flex justify-center items-center font-bold text-2xl ">Education</h1>
            </div></div>
          <div className="flex justify-center mt-10 gap-8 rounded-2xl ">
            <div className="shadow shadow-blue-300 p-5 rounded-2xl">
              <div className="flex justify-center"><GraduationCap className="text-blue-500  size-15 p-1 rounded-full border-2 border-blue-500 mb-2" /></div>
              <p className="flex justify-center text-2xl">B.Sc Computer Science</p>
              <p className="flex justify-center">St. Joseph's College of Arts & Science</p>
              <p className="flex justify-center">Annamalai University</p>
              <p className="flex justify-center">2022-2024</p>
            </div>
            <div className="shadow shadow-blue-300 p-5 rounded-2xl ">
              <div className="flex justify-center"> <GraduationCap className="text-blue-500    size-15 p-1 rounded-full border-2 border-blue-500 mb-2 " /></div>
              <p className="flex justify-center text-2xl ">MCA</p>
              <p className="flex justify-center">Meenakshi College of Engineering</p>
              <p className="flex justify-center">Anna University</p>
              <p className="flex justify-center">2024-2026</p>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};
export default Education;