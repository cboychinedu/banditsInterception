// Using client 
"use client";

// Importing the necessary modules 
import Link from 'next/link';
import Cookies from 'js-cookie';
import React, { Fragment, useState } from 'react';
import EarthLogo from "@/images/register/earth.jpg";
import Footer from '@/components/footer/footer';
import Navbar from '@/components/navbar/navbar';
import { useRouter } from 'next/navigation';
import { ShieldCheck } from 'lucide-react';
import AlertBox from '@/components/alertBox/alertBox';

// Setting the interface for the credentials 
interface credentialsInterface {
    email: string; 
    password: string; 
}

// Creating the login component 
const Login = () => {
    // Setting the router 
    const router = useRouter(); 

    // Setting the state for the alertbox 
    const [alertDisplay, setAlert] = useState({
        show: false, 
        message: "", 
        type: ""
    }); 

    // Setting the state for the credentials
    const [credentials, setCredentials] = useState<credentialsInterface>({
        email: "", 
        password: ""
    }); 

    // Creating a function for setting the cookie 
    const setCookie = (cookie: string) => {
        // Setting the cookie, and making it globally 
        Cookies.set("banditAppCookie", cookie, {
            expires: 1, 
            path: "/"
        })
    }; 

    // Creating a function for handling the change on the input form 
    const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        // Setting the credentials value 
        setCredentials({
            ...credentials, 
            [event.target.name]: event.target.value,
        }); 
    }; 

    // Creating a function for handling the login 
    const handleLogin = async (event:React.FormEvent) => {
        // Prevent default submission
        event.preventDefault(); 

        // Checking the email 
        if (credentials.email === "") {
            // Displaying the alert box 
            setAlert({
                show: true, 
                message: "Email is required.", 
                type: "error"
            }); 

            // Pausing the submission
            return; 
        }

                // Checking if the email value contains @
        else if (!credentials.email.includes("@")) {
            // Displaying the alert box 
            setAlert({
                show: true, 
                message: "Email address must include @...", 
                type: "error"
            }); 

            // Pausing the submission 
            return; 
        }

        // Checking the password 
        else if (credentials.password === "") {
            // Displaying the alert box 
            setAlert({
                show: true, 
                message: "Password is required.", 
                type: "error"
            }); 

            // Pausing the submission 
            return; 
        }

        // Else if all forms were complete and filled, execute the 
        // block of code below 
        else {
            // getting the login data 
            const loginData = JSON.stringify(credentials); 

            // Setting the backend server url 
            const serverUrl: string = `${process.env.NEXT_PUBLIC_SERVER_URL}/auth/login`; 

            // Using try catch block to send the request to the backend server 
            try {
                // Making the request to the login route 
                const response = await fetch(serverUrl, {
                    method: "POST", 
                    headers: { "Content-Type": "application/json" }, 
                    body: loginData
                }); 

                // If there was no response from the server 
                if (!response.ok) {
                    // handle the server side error 
                    const errorData = await response.json(); 

                    // Displaying the error message 
                    setAlert({
                        show: true, 
                        message: errorData.message || "Login failed.", 
                        type: "error"
                    }); 

                    // Auto hide the alert after 7 seconds 
                    setTimeout(() => setAlert({ show: false, message: "", type: ""}), 7000); 
                    return; 
                }

                // Else if the server returned a response, get the response and convert it 
                // into a json object 
                else {
                    // Convert the response data into a json object 
                    const responseData = await response.json(); 

                    // If the user was logged in execute the block of code below 
                    if (responseData.status === "success") {
                        // Setting the cookies, and making it globally
                        setCookie(responseData.token); 

                        // Navigate the user to the dashboard page 
                        router.push("/api/dashboard"); 
                    }

                    // Else if the response data was an error, execute the block of code below 
                    else {
                        // Display the error message 
                        setAlert({
                            show: true, 
                            message: responseData.message, 
                            type: "error"
                        }); 

                        // Auto hide the message after 7 seconds 
                        setTimeout(() => { setAlert({ show: false, message: "", type: "" })}, 7000); 
                    }
                }
            }

            // Catch the error 
            catch (error: any) {
                // Display the error message 
                setAlert({ show: true, message: "Error connecting to the server.", type: "error" });

                // Pause the submission 
                return;
            }
        }
    }

    // Rendering the jsx component
    return (
        <Fragment>
            {/* Adding the navbar */}
            <Navbar />

            {/* Custom Alert Box */}
            {alertDisplay.show && (
                <AlertBox
                    show={alertDisplay.show}
                    message={alertDisplay.message}
                    type={alertDisplay.type}
                    setAlert={setAlert}
                />
            )}

            {/* Adding the main div */}
            <div
                style={{ backgroundImage: `url(${EarthLogo.src})` }}
                className="relative flex min-h-screen w-full flex-col bg-cover bg-center bg-no-repeat"
            >
                {/* Optional dark overlay so navbar and page text stay easy to read */}
                <div className="absolute inset-0 bg-black/50" />

                {/* Content wrapper sits above the overlay */}
                <div className="relative z-10 flex flex-1 flex-col">
                    {/* flex-1 expands the main area so the footer stays at the bottom */}
                    <main className="flex flex-1 flex-col items-center justify-center px-4 text-white pb-[100px] pt-[60px]">
                        {/* Adding the inner main section */}
                        <section className="p-6.25 border rounded-md border-[#2a323c] h-fit w-full lg:w-[35%] sm:w-full md:w-[40%] bg-[#161b21]">
                            <div className="flex flex-row items-center justify-between mb-[20px]">
                                <h2 className="text-[#2e8cb8] font-semibold"> TERMINAL AUTHENTICAION </h2>
                                <span className="text-[#8B949E]"> NODE SEC-01 </span>
                            </div>
                            <div>
                                <h2> Operator Sign In </h2>
                            </div>
                            <div className="mb-[20px] lg:w-[75%] w-fit">
                                <p className="text-[#777f88] text-[12px]"> Enter your operator credentials to access regional threat telemetry and intercepted feeds. </p>
                            </div>

                            <div className="mb-[20px]">
                                <hr className="text-[#232932]" />
                            </div>

                            <div className='grid w-full mb-[15px]'>
                                <div className='flex flex-col gap-1.5'>
                                    <label
                                        htmlFor='email'
                                        className="font-mono text-[11px] uppercase tracking-wider text-[#8B949E]"
                                    >
                                        OPERATOR ID OR EMAIL
                                    </label>
                                    <input
                                        id="email"
                                        name="email"
                                        type="email"
                                        value={credentials.email}
                                        onChange={handleChange}
                                        placeholder="op-04@command.sec"
                                        className="w-full rounded-md border border-[#2A313C] bg-[#0E1116] px-3 py-2.5 text-[13px] text-[#F0F6FC] placeholder-[#8B949E]/60 outline-none transition focus:border-[#38BDF8] focus:ring-1 focus:ring-[#38BDF8]/40 hover:border-[#586377]"
                                    />
                                </div>
                            </div>

                            {/* Adding the security passphrase */}
                            <div className="mb-[13px]">
                                <div className="flex flex-col gap-1.5">
                                    <label htmlFor='password' className="font-mono text-[11px] uppercase tracking-wider text-[#8B949E]" > SECURITY PASSPHRASE </label>
                                    <input
                                        id="password"
                                        name="password"
                                        type="password"
                                        value={credentials.password}
                                        onChange={handleChange}
                                        className="w-full rounded-md border border-[#2A313C] bg-[#0E1116] px-3 py-2.5 text-[13px] text-[#F0F6FC] placeholder-[#8B949E]/60 outline-none transition focus:border-[#38BDF8] focus:ring-1 focus:ring-[#38BDF8]/40 hover:border-[#586377]"
                                        placeholder='Enter your security passphrase here.'
                                    />
                                </div>
                            </div>

                            <div className="mb-[15px]"> 
                                <div className="flex justify-start"> 
                                    <input type="checkbox" className="accent-[#2a323c] cursor-pointer" />
                                    <span className="text-[#777f88] text-[12px] ml-[5px]"> Bind hardware token for 8-hour shift </span>
                                </div>
                            </div>

                            {/* Adding the button */}
                            <div className="mb-[25px]">
                                <button
                                    onClick={handleLogin}
                                    className="flex justify-center sm:items-center items-center bg-[#38bdf8] p-3 px-4 rounded-[5px] text-black font-medium cursor-pointer transition-all duration-200 ease-out hover:bg-[#7dd3fc] hover:-translate-y-0.5 hover:shadow-[0_0_20px_rgba(56,189,248,0.45)] active:translate-y-0 active:scale-95 w-full text-[14px]">
                                    <ShieldCheck />
                                    <span> Authenticate Session </span>
                                </button>
                            </div>

                            {/* Adding the horizontal line */}
                             <div className="mb-[20px]">
                                <hr className="text-[#232932]" />
                            </div>

                            {/* Adding the register section */}
                            <div className="mb-[20px] flex justify-between items-center"> 
                                <span className="text-[#777f88] text-[12px]"> New analyst terminal? </span>
                                <Link href="/register" className="text-[12px] transition-all duration-200 ease-out text-[#7dd3fc] hover:text-[#7dd3fc] hover:-translate-y-0.5  active:translate-y-0 active:scale-95"> Request Clearance </Link>
                            </div>
                        </section>
                    </main>

                </div>

            </div>


            {/* Adding the footer */}
            <Footer />
        </Fragment>
    )
}

// Exporting the login page 
export default Login; 