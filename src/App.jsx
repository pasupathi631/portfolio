import Navbar from "./component/navbar";
import React from "react";
import About from "./component/about";
import Education from "./component/education"
import Intership from "./component/intership";
import Certificate from "./component/certificate";
import Technicalskill from "./component/technical";
import Contactme from "./component/contact";


function App() {
  return (
    <div className="App" >
      <Navbar />
      <section id="About Me"  className="scroll-mt-28">
      <About />
      </section>

      <section id="Education" className="scroll-mt-28">
      <Education />
      </section> 

      <section id="Intership" className="scroll-mt-28">
      <Intership />
      </section>

      <section id="Certificate" className="scroll-mt-28">
      <Certificate />
      </section>

      <section id="Technicalskill" className="scroll-mt-28">
        <Technicalskill />
      </section>

      <section id="Contactme" className="scroll-mt-28">
        <Contactme  />
      </section>
     
    </div>
  );
}

export default App;
