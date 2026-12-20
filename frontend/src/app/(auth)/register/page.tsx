// Using client 
"use client";

// Importing the necessary modules 
import React, { Fragment, useState } from 'react';
import EarthLogo from "@/images/register/earth.jpg";
import Footer from '@/components/footer/footer';
import Navbar from '@/components/navbar/navbar';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ShieldCheck } from 'lucide-react';
import AlertBox from '@/components/alertBox/alertBox';

// Setting the interface for the credentials
interface credentialsInterface {
    firstname: string;
    lastname: string;
    email: string;
    securityClearanceCode: string;
    password: string;
}

// Creating the register component 
const Register = () => {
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
        firstname: "",
        lastname: "",
        email: "",
        securityClearanceCode: "",
        password: "",
    });

    // Creating a function for handling the change on the input forms 
    const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        // Setting the credentials value 
        setCredentials({
            ...credentials,
            [event.target.name]: event.target.value,
        });
    };

    // Creating a function for handling the register 
    const handleRegister = async (event: React.FormEvent) => {
        // Prevent default submission 
        event.preventDefault();

        // Checking the firstname 
        if (credentials.firstname === "") {
            // Displaying the alert box 
            setAlert({
                show: true, 
                message: "Firstname is required.", 
                type: "error"
            }); 

            // Pausing the submission
            return; 
        }

        // Checking the last name 
        else if (credentials.lastname === "") {
            // Displaying the alert box 
            setAlert({
                show: true, 
                message: "Lastname is required.", 
                type: "error"
            }); 

            // Pausing the submission
            return; 
        }

        // Checking the email value 
        else if (credentials.email === "") {
            // Displaying the email 
            setAlert({
                show: true, 
                message: "Email address is required.", 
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

        // Checking the clearanceCode 
        else if (credentials.securityClearanceCode === "") {
            // Displaying the alert box 
            setAlert({
                show: true, 
                message: "Clearance code required.", 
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
            // Getting the registration data 
            const registrationData = JSON.stringify(credentials); 

            // Setting the backend server url 
            const serverUrl: string = `${process.env.NEXT_PUBLIC_SERVER_URL}/auth/register`; 

            // Using try catch block to send the request to the backend server 
            try {
                // Making the request to the register route 
                const response = await fetch(serverUrl, {
                    method: "POST", 
                    headers: { "Content-Type": "application/json" }, 
                    body: registrationData
                }); 

                // If there was no response from the server 
                if (!response.ok) {
                    // Handle the server side error 
                    const errorData = await response.json(); 

                    // Displaying the error message 
                    setAlert({
                        show: true, 
                        message: errorData.message || "Registration failed.", 
                        type: "error"
                    }); 

                    // Auto hide the alert after 7 seconds 
                    setTimeout(() => setAlert({ show: false, message: "", type: ""}), 7000); 
                    return; 
                }

                // Else if the server returned a response, get the response and convert it 
                // into a JSON object 
                else {
                    // Convert the response data into a json object 
                    const responseData = await response.json(); 

                    // If the user was registered, execute the block of code below 
                    if (responseData.status === "success") {
                        // Display the status message 
                        setAlert({ 
                            show: true, 
                            message: responseData.message, 
                            type: "success"
                        }); 

                        // Auto hide, and navigate the user to the login page 
                        setTimeout(() => { setAlert({ show: false, message: "", type: "" }); router.push("/login") }, 6000)
                    }

                    // Else if the response data status was not success 
                    else {
                        // Display the status message 
                        setAlert({ show: true, message: responseData.message, type: "error"}); 

                        // Auto hide the error after 7 seconds 
                        setTimeout(() => setAlert({ show: false, message: "", type: ""}), 7000); 

                        // Pause the submission 
                        return; 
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
            {/* Adding the navbar  */}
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
                                <h2 className="text-[#2e8cb8] font-semibold"> CLEARANCE ENROLLMENT </h2>
                                <span className="text-[#8B949E]"> LEVEL L4 </span>
                            </div>
                            <div>
                                <h2> Request Operator Clearance </h2>
                            </div>
                            <div className="mb-[20px] lg:w-[75%] w-fit">
                                <p className="text-[#777f88] text-[12px]"> Provision a new security analyst terminal for regional sector monitoring. </p>
                            </div>

                            <div className="mb-[20px]">
                                <hr className="text-[#232932]" />
                            </div>

                            <div className="grid w-full grid-cols-1 gap-3 sm:grid-cols-2 mb-[15px]">
                                <div className="flex flex-col gap-1.5">
                                    <label
                                        htmlFor="firstname"
                                        className="font-mono text-[11px] uppercase tracking-wider text-[#8B949E]"
                                    >
                                        FIRSTNAME
                                    </label>
                                    <input
                                        id="firstname"
                                        name="firstname"
                                        value={credentials.firstname}
                                        onChange={handleChange}
                                        type="text"
                                        placeholder="K. Vance"
                                        className="w-full rounded-[6px] border border-[#2A313C] bg-[#0E1116] px-3 py-2.5 text-[13px] text-[#F0F6FC] placeholder-[#8B949E]/60 outline-none transition focus:border-[#38BDF8] focus:ring-1 focus:ring-[#38BDF8]/40 hover:border-[#586377]"
                                    />
                                </div>

                                <div className="flex flex-col gap-1.5">
                                    <label
                                        htmlFor="lastname"
                                        className="font-mono text-[11px] uppercase tracking-wider text-[#8B949E]"
                                    >
                                        LASTNAME
                                    </label>
                                    <input
                                        id="lastname"
                                        name="lastname"
                                        value={credentials.lastname}
                                        onChange={handleChange}
                                        type="text"
                                        placeholder="Smith"
                                        className="w-full rounded-[6px] border border-[#2A313C] bg-[#0E1116] px-3 py-2.5 text-[13px] text-[#F0F6FC] placeholder-[#8B949E]/60 outline-none transition focus:border-[#38BDF8] focus:ring-1 focus:ring-[#38BDF8]/40 hover:border-[#586377]"
                                    />
                                </div>
                            </div>

                            {/* Adding the command email div  */}
                            <div className="mb-[15px]">
                                <div className="flex flex-col gap-1.5">
                                    <label
                                        htmlFor="commandEmail"
                                        className="font-mono text-[11px] uppercase tracking-wider text-[#8B949E]"
                                    >
                                        COMMAND EMAIL
                                    </label>
                                    <input
                                        id="commandEmail"
                                        name="email"
                                        value={credentials.email}
                                        onChange={handleChange}
                                        type="text"
                                        placeholder="op-04@command.sec"
                                        className="w-full rounded-md border border-[#2A313C] bg-[#0E1116] px-3 py-2.5 text-[13px] text-[#F0F6FC] placeholder-[#8B949E]/60 outline-none transition focus:border-[#38BDF8] focus:ring-1 focus:ring-[#38BDF8]/40 hover:border-[#586377]"
                                    />
                                </div>
                            </div>

                            {/* Adding the primary sector assignment */}
                            <div className="mb-[15px]">
                                <div className='flex flex-col gap-1.5'>
                                    <label
                                        htmlFor="primarySectorAssignment"
                                        className="font-mono text-[11px] uppercase tracking-wider text-[#8B949E]"
                                    >
                                        SECURITY CLEARANCE CODE
                                    </label>
                                    <input
                                        id="primarySectorAssignment"
                                        name="securityClearanceCode"
                                        value={credentials.securityClearanceCode}
                                        onChange={handleChange}
                                        type="password"
                                        placeholder="Security Clearance Code"
                                        className="w-full rounded-md border border-[#2A313C] bg-[#0E1116] px-3 py-2.5 text-[13px] text-[#F0F6FC] placeholder-[#8B949E]/60 outline-none transition focus:border-[#38BDF8] focus:ring-1 focus:ring-[#38BDF8]/40 hover:border-[#586377]"
                                    />
                                </div>
                            </div>

                            {/* Adding the password */}
                            <div className="mb-[15px]">
                                <div className='flex flex-col gap-1.5'>
                                    <label
                                        htmlFor="password"
                                        className="font-mono text-[11px] uppercase tracking-wider text-[#8B949E]"
                                    >
                                        PASSWORD
                                    </label>
                                    <input
                                        id="password"
                                        name="password"
                                        value={credentials.password}
                                        onChange={handleChange}
                                        type="password"
                                        placeholder="Enter your password"
                                        className="w-full rounded-md border border-[#2A313C] bg-[#0E1116] px-3 py-2.5 text-[13px] text-[#F0F6FC] placeholder-[#8B949E]/60 outline-none transition focus:border-[#38BDF8] focus:ring-1 focus:ring-[#38BDF8]/40 hover:border-[#586377]"
                                    />
                                </div>
                            </div>

                            {/* Adding the button */}
                            <div className="mb-[25px]">
                                <button
                                    onClick={handleRegister}
                                    className="flex justify-center sm:items-center items-center bg-[#38bdf8] p-3 px-4 rounded-[5px] text-black font-medium cursor-pointer transition-all duration-200 ease-out hover:bg-[#7dd3fc] hover:-translate-y-0.5 hover:shadow-[0_0_20px_rgba(56,189,248,0.45)] active:translate-y-0 active:scale-95 w-full text-[14px]">
                                    <ShieldCheck />
                                    <span> Submit Clearance Request</span>
                                </button>
                            </div>

                            {/* Adding the horizontal line */}
                            <div className="mb-[25px]">
                                <hr className="text-[#232932]" />
                            </div>

                            {/* Adding the already cleared div */}
                            <div className="flex justify-between sm:items-center items-center">
                                <div>
                                    <p className="text-[#525a61] text-[14px]"> Already cleared? </p>
                                </div>
                                <div>
                                    <Link href="/login" aria-label='Going to the login screen' className="text-[#38bdf8] text-[14px]">
                                        Operator Sign In
                                    </Link>
                                </div>
                            </div>

                        </section>
                    </main>

                    <footer>
                        <Footer />
                    </footer>
                </div>
            </div>
        </Fragment>
    );
};

// Exporting the register component 
export default Register;