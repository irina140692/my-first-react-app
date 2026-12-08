import { IoIosPhonePortrait, IoMdMail } from "react-icons/io";
import { FaFacebook, FaTwitter } from "react-icons/fa";
import { SiGoogleads } from "react-icons/si";

import './App.css'


function App() {

  return (
    <>
      <header>
        <div className=" flex items-center gap-2 justify-between container mx-auto py-5 bg-gray-100">
          <div className="">
            <span className="">
              <IoMdMail />
              info@info.ru
            </span>
            <span className="">
              <IoIosPhonePortrait />a
              +996 554500990
            </span>
          </div>



          <div className="">
            <a href="" className="" ><FaFacebook /></a>
            <a href="" className="" ><SiGoogleads /></a>
            <a href="" className="" ><FaTwitter /></a>

          </div>
        </div>



      </header >
    </>
  )
}

export default App
