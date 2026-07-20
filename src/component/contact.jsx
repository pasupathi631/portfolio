import React from "react";
import { Mail, MapPinned, Phone } from "lucide-react"
const Contactme = () => {
    return (
        <div>

            {/* header */}

            <div className="bg-amber-300  ">
                <h1 className="flex justify-center text-2xl font-bold">Contact Me</h1>
            </div>

            {/* grid */}
            <div className="grid grid-cols-2 gap-4  m-4 p-4">
                {/* details */}
                <div className="bg-slate-50 mx-4 p-5  ">
                    <div className="flex justify-between mx-48 my-3  ">
                        <div className=" rounded-full p-2 flex justify-between  ">
                            <img width="48" height="48" src="https://img.icons8.com/fluency/48/gmail-new.png" alt="gmail-new" className="size-6 mr-2" />
                            <p className="flex justify-center items-center">pasupathi20048@gmail.com</p>
                        </div>
                    </div>



                    <div className="flex justify-between mx-48 my-3">
                        <div className=" rounded-full p-2 flex justify-between ">
                            <img width="48" height="48" src="https://img.icons8.com/fluency/48/phone--v2.png" alt="phone--v2" className="size-6 mr-2" />
                            <p className="flex justify-center items-center">+91 9600919208</p>
                        </div>

                    </div>

                    <div className="flex justify-between mx-48 my-3">
                        <div className=" rounded-full p-2 flex justify-between ">
                            <img width="48" height="48" src="https://img.icons8.com/fluency/48/map-marker--v1.png" alt="map-marker--v1" className="size-6 mr-2" />
                            <p className="flex justify-center items-center">Kallakurichi, Tamil nadu, India</p>
                        </div>

                    </div>

                    <div className="flex justify-between mx-48 my-3">
                        <div className=" rounded-full p-2 flex justify-between ">
                            <img width="48" height="48" src="https://img.icons8.com/color/48/linkedin-circled--v1.png" alt="linkedin-circled--v1" className="size-6 mr-2" />
                            <p className="flex justify-center items-center">https://www.linkedin.com/in/pasupathi03</p>
                        </div>

                    </div>

                    <div className="flex justify-between mx-48 my-3">
                        <div className=" rounded-full p-2 flex justify-between ">
                            <img width="48" height="48" src="https://img.icons8.com/fluency/48/git.png" alt="git" className="size-6 mr-2" />
                            <p className="flex justify-center items-center">https://github.com/pasupathi631</p>
                        </div>

                    </div>

                </div>


                {/* send message */}
                <div className="bg-slate-50">
                    <div className="flex justify-between my-2 mx-4">
                  
                              <div className="p-2 ">
                                <label className="font-bold font-serif text-black" htmlFor="#">Customer ID <span className="text-red-600">*</span></label>
                                <br />
                                <input
                                    type="text"
                                    name="customerId"
                                    className="w-80 outline-none bg-slate-50 border border-blue-300 rounded-sm p-2 focus:ring-2 focus:ring-blue-300 hover:bg-blue-50 transition"
                                    placeholder="Example: CUS001"
                                />
                            </div>
                            <div className="p-2 ">
                                <label className="font-bold font-serif text-black" htmlFor="#">Customer ID <span className="text-red-600">*</span></label>
                                <br />
                                <input
                                    type="text"
                                    name="customerId"
                                    className="w-80 outline-none bg-slate-50 border border-blue-300 rounded-sm p-2 focus:ring-2 focus:ring-blue-300 hover:bg-blue-50 transition"
                                    placeholder="Example: CUS001"
                                />
                            </div>
                            </div> 
                            <div className="m-4">
                              <div className="p-2 ">
                                <label className="font-bold font-serif text-black" htmlFor="#">Customer ID <span className="text-red-600">*</span></label>
                                <br />
                                <input
                                    type="text"
                                    name="customerId"
                                    className="w-full outline-none bg-slate-50 border border-blue-300 rounded-sm p-2 focus:ring-2 focus:ring-blue-300 hover:bg-blue-50 transition"
                                    placeholder="Example: CUS001"
                                />
                            </div>
                            </div>
                            <div className="m-4">
                              <div className="p-2 ">
                                 <textarea
    rows="5"
    cols="50"
    placeholder="Door No, Street, City, State, Pincode"
    className="outline-blue-300 bg-blue-50 rounded-md p-2 resize-none"
  ></textarea>
                            
                            </div>
                            </div>
                </div>
            </div>


        </div>


    );
};
export default Contactme;