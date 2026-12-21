// Using client 
"use client"; 

// Importing the necessary modules 
import Navbar from "@/components/navbar/navbar";
import Footer from "@/components/footer/footer";


// Creating the Dashboard component
const Dashboard = () => {
    return(
        <main> 
            {/* Adding the navbar */}
            <Navbar /> 

            <main className="h-screen text-white p-7.5"> 
                <p> Dashboard Page </p>
            </main>


            {/* Adding the footer */}
            <Footer />
        </main>
    )
}

// Exporting the Dashboard 
export default Dashboard; 