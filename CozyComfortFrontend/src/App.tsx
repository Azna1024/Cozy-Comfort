import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";

// Pages
import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Login from "./pages/Login";
import Register from "./pages/Register";
import NotFound from "./pages/NotFound";

// Dashboards
import SellerDashboard from "./components/Dashboard/SellerDashboard";
import ManufacturerDashboard from "./components/Dashboard/ManufacturerDashboard";
import DistributorDashboard from "./components/Dashboard/DistributorDashboard";


const queryClient = new QueryClient();

const App = () => (
    <QueryClientProvider client={queryClient}>
        <TooltipProvider>
            <Toaster />
            <Sonner />
            <BrowserRouter>
                <Routes>
                    {/* Public Pages */}
                    <Route path="/" element={<Home />} />
                    <Route path="/about" element={<About />} />
                    <Route path="/contact" element={<Contact />} />
                    <Route path="/login" element={<Login />} />
                    <Route path="/register" element={<Register />} />

                    {/* Seller Routes */}
                    <Route path="/inventory" element={<SellerDashboard />} />
                    <Route path="/my-orders" element={<SellerDashboard />} />

                  
                    {/* Manufacturer Routes */}
                    <Route path="/manufacturer" element={<ManufacturerDashboard activeSection="blankets" />} />
                    <Route path="/manufacturer/orders" element={<ManufacturerDashboard activeSection="orders" />} />


                    {/* Distributor Routes */}
                    <Route path="/distributor-inventory" element={<DistributorDashboard />} />
                    <Route path="/distributor-orders" element={<DistributorDashboard />} />

                    {/* Catch-all route */}
                    <Route path="*" element={<NotFound />} />
                </Routes>
            </BrowserRouter>
        </TooltipProvider>
    </QueryClientProvider>
);

export default App;
