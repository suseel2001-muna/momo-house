import girlimage from "../assets/girlimage.png";

import gradient from "../assets/gradient.png";

import image1 from "../assets/image1.png";
import image2 from "../assets/image2.png";
import { FaPlayCircle } from "react-icons/fa";

function About() {
  return (
    <div className="aboutus ">
      <div className="flex justify-center items-center py-8 gap-7">
        <div className="w-[40%] space-y-2.5">
          <h1 className="text-[#0C6967] italic text-5xl font-Allura h-16 align-top">
            About Us
          </h1>
          <p className="text-[#6B788E] uppercase text-[15px]">
            {" "}
            we are our self on
          </p>
          <h2 className="text-[#101828] text-2xl font-bold">
            Our authentic momo recipes
            <br />{" "}
            <span className="text-[#D95103]">
              passed down through <br /> generations
            </span>
          </h2>
        </div>
        <div>
          <img className="w-[402px] h-[440px]" src={girlimage} alt="" />
        </div>
      </div>

      <div
        style={{
          backgroundImage: `url(${image1})`,
          backgroundPosition: "center top",
          backgroundSize: "cover",
          height: "400px",
        }}
        className="border section2 py-7 flex justify-center items-baseline text-white gap-5 relative"
      >
        <div className="w-[75%] absolute top-[250px] ">
          <h1 className="text-3xl font-bold">Process behind the making</h1>
          <p className="pb-6">
            See how we make momos that you like only best indgredients
          </p>

          <button className="flex justify-between items-center gap-2 bg-[#0C6967] h-[44px] p-[14px] rounded-3xl">
            <FaPlayCircle size={18} /> watch the video
          </button>
        </div>
      </div>
      <div className="section 3 flex justify-center items-start my-12">
        <div className="w-[70%] flex" >
          <div> 
          <h2 className="text-[#101828] text-2xl font-bold">
            Our authentic momo recipes
            <br />{" "}
            <span className="text-[#D95103]">
              passed down through <br /> generations
            </span>
          </h2>
          <p className="text-[#6B788E] text-[15px]">
            Lorem ipsum dolor sit amet consectetur. Lectus faucibus lorem ac
            adipiscing. Leo odio tincidunt ipsum magna lacus viverra tincidunt.
            Viverra aliquet sollicitudin eget dapibus. Vestibulum velit viverra
            gravida consectetur sed facilisis ut morbi.
          </p>
        </div>
        <div className="w-[548px]">
          <img src={image2} />
        </div>
        </div>
        
      </div>
    </div>
  );
}

export default About;
