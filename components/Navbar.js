import { userContext } from "@/pages/_app";
import Link from "next/link";
import { useRouter } from "next/router";
import React, { useContext } from "react";
import { GiHamburgerMenu } from "react-icons/gi";
import { PiSignOutFill } from "react-icons/pi";

const Navbar = ({ setOpenTab, openTab }) => {
  const [user, setUser] = useContext(userContext);

  const router = useRouter();
  const logOut = () => {
   
    setUser({});
    localStorage.removeItem("userDetail");
    localStorage.removeItem("token");
    router.push("/login");
   
  };

  const imageOnError = (event) => {
    event.currentTarget.src = "/userprofile.png";
   
  };

  return (
    <nav className="w-full md:h-[110px] z-20 text-black bg-[#FF9D28] sticky top-0 max-w-screen">
    <div className="w-full md:py-3 py-1 px-5 flex items-center justify-between">
    
      <div className="md:hidden w-14 p-1 rounded">
        <img
          className="object-contain"
          src="/Logo.png"
          alt=""
        />
      </div>
      {user?.token && (
        <div className=" w-full md:flex items-center gap-3 hidden  justify-between  cursor-pointer">
          <div className="flex items-center gap-3 mt-6 cursor-pointer">
            {/* <div className="w-12 h-12 rounded-full overflow-hidden">
              <img
                src={user?.profile || "/userprofile.png"}
                alt=""
                className="w-full h-full object-cover"
                onError={imageOnError}
              />
            </div> */}
            <div className="flex flex-col text-left justify-center p-0">
              <p className="text-2xl font-semibold text-black ">
                {user?.name}

              </p>
            </div>
          </div>
          {user?.token ? (
            <div
              className="flex gap-2 items-center cursor-pointer mt-6 mr-3"
              onClick={logOut}
            >
              <div className="text-black text-center flex justify-center items-center text-[18px]">
                <p>SignOut</p>
               
              </div>
              <div className="bg-black rounded-full p-2">
                <PiSignOutFill className='text-3xl text-white' />
              </div>
            </div>
          ) : (
            <Link href={"/login"}>
              <div className="p-3 items-center">
                <p>LogIn</p>
              </div>
            </Link>
          )}
        </div>
      )}
      <div className="md:hidden">
        <GiHamburgerMenu
          className="text-2xl text-black "
          onClick={() => setOpenTab(!openTab)}
        />
      </div>
    </div>
  </nav>
  );
};

export default Navbar;
