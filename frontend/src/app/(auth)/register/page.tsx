// Using client 
"use client"; 

// Importing the necessary modules 
import React from 'react'; 
import Footer from '@/components/footer/footer';
import Navbar from '@/components/navbar/navbar';

// Creating the register component 
const Register = () => {
    // Rendering the jsx component 
    return (
        <main> 
            {/* Adding the navbar header */}
            <header> 
                <Navbar />
            </header>

            {/* Adding the main div */}
            <main>
                <p> Register Page </p> 

            </main>

            {/* Adding the footer */}
            <footer> 
                <Footer /> 
            </footer>
             
            
        </main>
    )
}

// Exporting the register component page 
export default Register; 