import { useEffect, useContext } from "react";
import { useRouter } from "next/router";
import { BsFillPersonFill } from "react-icons/bs";
import { userContext } from '@/pages/_app';

export default function Home() {
    const router = useRouter();
    const [user] = useContext(userContext);

    useEffect(() => {
        if (!user || user.type !== 'ADMIN') {
            if (typeof window !== "undefined") {
                localStorage.clear();
            }
            router.replace('/login');
        }
    }, [user, router]);

    // If user is not admin, don't render the component
    if (!user || user.type !== 'ADMIN') {
        return null;
    }

    return (
        <div className="bg-black h-[800px] pt-8 ps-8 overflow-y-auto">
            <div className="w-full flex justify-start mb-4">
                <div className="md:w-[262px] md:h-[161px] w-[180px] h-[100px] rounded-[14px] bg-white" alt="Total Users">
                    <div className="bg-white rounded-lg p-4 w-64">
                        <div className="flex justify-between items-center">
                            <div>
                                <p className="text-[#202224] text-[16px]">Individual Divers</p>
                                <p className="text-3xl font-bold text-black mt-4">150</p>
                            </div>
                            <div className="bg-purple-100 rounded-full p-3">
                                <BsFillPersonFill className="text-[#8280FF] text-[25px]"/>
                            </div>
                        </div>
                        <div className="flex items-center mt-4 text-green-500">
                            <i className="fas fa-arrow-up"></i>
                            <p className="ml-1 text-[16px]">8.5% </p>
                            <p className="ml-3 text-[16px] text-black "> Up from yesterday</p>
                        </div>
                    </div>
                </div>
            </div>
            <div className="w-full flex justify-center">
                <img src="/Sales-Details.png" className="md:w-[1138px] md:h-[440px] md:m-0 mt-16 h-[320px] w-[1100px]" alt="Sales Details" />
            </div>
        </div>
    );
}