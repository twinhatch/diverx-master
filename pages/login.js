
import { FaEyeSlash } from "react-icons/fa";
import { IoEyeSharp } from "react-icons/io5";
import { useContext, useState } from "react";
import { useRouter } from "next/router";
import { Api } from "@/services/service2";
import { validateEmailAddress } from "@/services/validator";
import { userContext } from "./_app";

const login = (props) => {
    const [showPassword, setShowPassword] = useState(false);
    const router = useRouter()
    const [user, setUser] = useContext(userContext);
    const [data, setData] = useState({
        email: '',
        password: '',
    })

    const togglePasswordVisibility = () => {
        setShowPassword(!showPassword);
    };
    const submit = async (e) => {
        e.preventDefault();
        if (data.email && data.password) {
            if (!validateEmailAddress(data.email, props.toaster)) {
                return
            }
            props.loader(true);
            Api("post", 'api/masterlogin', { ...data }, router).then(
                (res) => {
                    props.loader(false);
                    console.log("res================>", res);
                    localStorage.setItem('userDetail', JSON.stringify(res.data))
                    setUser(res.data)
                    localStorage.setItem('token', res.data.token)
                    props.toaster({ type: "success", message: "Login Successful" });

                    if (res.data.type) {
                        if (res.data.type === 'ADMIN') {
                            router.push('/AllProfile');
                        } else if (res.data.type === 'HR') {
                            router.push('/AllProfile');
                        } else if (res.data.type === 'DIVER') {
                            const id = res.data._id; 
                            router.push(`/addDriver?id=${id}`);
                        } else {
                            console.log('Unknown user type');
                        }
                        
                    } else {
                        console.log('User  type is not defined');
                    }
                },
                (err) => {
                    props.loader(false);
                    console.log(err);
                    props.toaster({ type: "error", message: err?.message });
                }
            );
        }
        else {
            props.toaster({ type: "error", message: "Missing credentials" });
        }
    }
    return (
        <>
            <section className="bg-[#252525] h-[700px] md:h-full" style={{ backgroundImage: 'url("/LoginPage.png")', backgroundSize: "cover", backgroundPosition: "center", backgroundRepeat: "no-repeat" }}>
                {/* <div
                    className="absolute"
                    style={{
                        background: 'linear-gradient(180deg, #EF8F28 0%, #9F4725 100%)',
                        width: '1276px',
                        height: '1056px',
                        top: '-485px',
                        left: '149px',
                        zIndex: -1 
                    }}
                ></div> */}
                <div className="">
                    <div className="flex flex-col items-center justify-center px-4 py-6 mx-auto md:h-screen lg:py-0">
                        <div className="w-full bg-transparent  md:mt-0 mt-16 sm:max-w-md xl:p-0">
                            <div className="p-3 space-y-4 md:space-y-4 sm:p-10">
                                <div className="flex justify-center">
                                    <img className="w-[90px] h-18 mr-2" src="/login-image.png" alt="logo" />
                                </div>
                                <h1 className="text-2xl font-bold leading-tight tracking-tight md:text-3xl text-white text-center">
                                    Welcome back
                                </h1>
                                <p className="text-gray-300 text-center">We are excited to have your back. Log in now and access your account.</p>
                                <form className="space-y-4 md:space-y-6" action="#" onSubmit={submit}>
                                    <div>
                                        <input type="email" name="email" id="email" className="border bg-transparent text-gray-300 rounded-[4px] focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500" placeholder="Username or Email" required=""
                                            value={data.email}
                                            onChange={((e) => {
                                                setData({ ...data, email: e.target.value })
                                            })} />
                                    </div>
                                    <div className="relative">
                                        <input
                                            type={showPassword ? "text" : "password"}
                                            name="password"
                                            id="password"
                                            placeholder="Password"
                                            className="bg-transparent border border-gray-300 text-gray-300 rounded-[4px] focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                                            required
                                            value={data.password}
                                            onChange={((e) => {
                                                setData({ ...data, password: e.target.value })
                                            })} />
                                        <button
                                            type="button"
                                            onClick={togglePasswordVisibility}
                                            className="absolute right-3 top-2.5"
                                        >
                                            {showPassword ? (
                                                <IoEyeSharp className="h-5 w-5 text-gray-300" />
                                            ) : (
                                                <FaEyeSlash className="h-5 w-5 text-gray-300" />
                                            )}
                                        </button>
                                    </div>
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-start">
                                            <div className="flex items-center h-5">
                                                <input id="remember" aria-describedby="remember" type="checkbox" className="w-4 h-4 border border-gray-300 rounded bg-gray-50 focus:ring-3 focus:ring-primary-300 dark:bg-gray-700 dark:border-gray-600 dark:focus:ring-primary-600 dark:ring-offset-gray-800" required="" />
                                            </div>
                                            <div className="ml-3 text-sm md:text-[17px]">
                                                <label htmlFor="remember" className="text-gray-300">Remember me</label>
                                            </div>
                                        </div>
                                        <a href="#" className="text-sm md:text-[17px] font-medium hover:underline text-gray-300">Forgot Your password?</a>
                                    </div>
                                    <button type="submit" className="w-full text-white hover:bg-gray-700 focus:ring-4 focus:outline-none focus:ring-gray-800 font-medium rounded-lg text-[24px] px-5 py-2.5 text-center" style={{ background: 'linear-gradient(90.67deg, #974025 -7.12%, #FF9D28 114.37%)', color: 'white', border: 'none', padding: '10px 20px', borderRadius: '5px', fontSize: '16px', cursor: 'pointer' }}>
                                        Log In
                                    </button>
                                </form>
                            </div>
                        </div>
                    </div>
                    {/* <div className="flex justify-center mt-6">
                        <img src="/design-1.png" alt="additional image" className="mr-4" style={{ width: '195.04px', height: '123.36px', transform: 'rotate(169.81deg)' }} />
                        <img src="/Livello-8.png" alt="additional image" style={{ width: '96.73px', height: '123.14px', transform: 'rotate(-55.89deg)' }} />
                    </div> */}
                </div>
            </section>
        </>
    )
}

export default login;