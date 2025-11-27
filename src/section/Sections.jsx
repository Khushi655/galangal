// import { motion } from "framer-motion";
import FullScreenTestimonials from "../Componets/AllPages/Testimonials";
import SignatureDish from "../Componets/AllPages/SignatureDish";
import Menu from "../Componets/AllPages/Menu";
import Homepage from "../Componets/AllPages/Home";
import ContactUsSection from "../Componets/AllPages/Contact";
import AboutUs from "../Componets/AllPages/About";
import Gallery from "../Componets/AllPages/Gallery";
// import BookTable from "../Componets/AllPages/BookTable";

const Section=()=>{
    return(

        <div>

{/* Sections */}

{/*home section */}
<section
  id="home"
  className=" bg-white  flex justify-center items-center text-center h-screen  "
>
< Homepage />

{/* <img src="./2nd.jpg "
sName="w-full h-full object-cover absolute "></img> */}

  {/* <video
  src="./vedio.mp4"
  autoPlay
  loop
  muted
  playsInline
  className=" w-full object-cover h-full
  
  "/> */}


</section>




<section >
<SignatureDish />
</section>

<section>
<FullScreenTestimonials />
</section>


<section id="menu">
  < Menu />
</section>

<section id="gallery" className="pt-5" >
  <Gallery />
</section>

<section id="about">
<AboutUs />
</section>
{/* <section >
  <BookTable />
</section> */}
<section id="contact">
<ContactUsSection /> 
</section>


  </div>

    );
}
export default Section;