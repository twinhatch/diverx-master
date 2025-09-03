import Link from 'next/link';
import { useRouter } from 'next/router';
import React, { useContext } from 'react';
import { ImCross } from 'react-icons/im'
import { userContext } from '@/pages/_app';
import { useState,useEffect } from 'react';

const SidePannel = ({ setOpenTab, openTab }) => {
    const router = useRouter();
    const [user, setUser] = useContext(userContext);

    const menuItems = [
        {
            href: "/",
            title: "Dashboard",
            access: ["admin"] 
        },
        {
            href: "/AllProfile",
            title: "Diverx",
            access: ["admin"] 
        },
        {
            href: "/downloadData",
            title: "Download data",
            access: ["admin"] 
        },

    ];

    const filteredMenuItems = menuItems.filter(item => 
        item.access.includes(user?.type?.toLowerCase())
    );

    const imageOnError = (event) => {
        event.currentTarget.src = '/userprofile.png';
    };

    const [isAdmin, setIsAdmin] = useState(false);

    useEffect(() => {
        const userDetail = localStorage.getItem("userDetail");
        if (userDetail) {
            const user = JSON.parse(userDetail);
            setIsAdmin(user?.type === 'ADMIN');
        }
    }, []);


    return (
        <>
            <div className='xl:w-[250px] md:w-[250px] sm:w-[200px] md:block hidden  fixed top-0 left-0 z-20  bg-[#FF9D28] h-full'>
                <div className='flex flex-col'>
                <div className='py-5 border-b-2 border-black'>
                    <div className={`row-span-1 w-full  flex flex-col items-center justify-center ${isAdmin}? "cursor-pointer" : "" `}
                   
                   onClick={() => {
                    if (isAdmin) {
                        router.push('/');
                    } else {
                        
                        console.log('Access denied: Only admins can navigate to this page.');
                    }
                }}  
                    >
                        <img src="/Logo.png" alt="" className='w-28 h-28 object-contain' />
                        <p className='text-black text-2xl font-bold SonsieOne '>DiverX</p>
                    </div>
                </div>
                    <div className='md:flex flex-col justify-between flex-grow hidden'>
                        <ul className='w-full flex flex-col text-left '>
                            {filteredMenuItems.map((item, i) => (
                                <Link key={i} href={item.href} className={`${router.pathname === item.href ? 'bg-black text-white rounded-[8px]' : 'text-black'} items-center mx-10 cursor-pointer`}>
                                    <div className='py-3 ps-4 font-semibold hover:bg-black hover:text-white flex items-center gap-4  w-[170px]'>
                                        {item.title}
                                    </div>
                                </Link>
                            ))}
                        </ul>
                    </div>


                </div>
            </div>

            <div className={`w-full absolute top-0 bg-[#FF9D28] left-0 z-40 sm:hidden flex flex-col h-screen max-h-screen overflow-hidden bg-custom-blue ${openTab ? 'scale-x-100' : 'scale-x-0'} transition-all duration-300 origin-left`}>
                <div className=' row-span-1  w-full  relative text-white'>
                    <ImCross className='absolute top-4 right-4 z-40 text-2xl' onClick={() => setOpenTab(!openTab)} />
                    <div className='flex items-center gap-3 w-full  p-3 border-b-2 border-[#FFD93F]'>
                        <div className='w-12 h-12 rounded-full overflow-hidden'>
                            <img src={user?.profile} alt="" className='w-full h-full object-cover' onError={imageOnError} />
                        </div>
                        <div className='flex flex-col text-left justify-center'>
                            <p className='text-lg font-semibold'>DiverX</p>
                            <p className='-mt-2 text-sm'>{user?.email}</p>
                        </div>
                    </div>
                </div>
                <div className='flex flex-col'>
                    <div className={`w-full  z-40 sm:hidden flex flex-col h-screen max-h-screen overflow-hidden bg-custom-blue ${openTab ? 'scale-x-100' : 'scale-x-0'} transition-all duration-300 origin-left`}>
                        <ul className='w-full flex flex-col text-left mt-5' onClick={() => setOpenTab(false)}>
                            {filteredMenuItems.map((item, i) => (
                                <Link key={i} href={item.href} className="items-center mx-10 cursor-pointer"  >
                                    <div className='py-3 text-black hover:text-white rounded-md font-semibold flex items-center gap-4 hover:bg-black w-[200px] ps-6 mb-2'>
                                        {item.title}
                                    </div>
                                </Link>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>
        </>
    );
}

export default SidePannel;