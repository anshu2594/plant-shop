import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./index.css";

// Pages & Components
import App from "./App.jsx";
import Login from "./components/user-section/login.jsx";
import Register from "./components/user-section/register.jsx";
import About from "./components/section-1/about.jsx";
import Services from "./components/section-1/Services.jsx";
import Contact from "./components/section-1/Contact.jsx";

// Section 2 Components
import Plants from "./components/section-1/Plants.jsx"; // ✅ fixed path
import Profile from "./components/section-2/profile.jsx";
import Add_plants from "./components/section-2/add_plants.jsx";
import Yourplant from "./components/section-2/Yourplant.jsx";
import Addtocart from "./components/section-2/Add-to-cart.jsx";

// Context Providers
import { PlantProvider } from "./components/Allcontext/PlantContext.jsx";
import { ProfileProvider } from "./components/Allcontext/Profileinfo.jsx";
import { UserProvider } from "./components/Allcontext/UserContext.jsx";

// Optional Error Boundary
import ErrorBoundary from "./components/Allcontext/ErrorBoundary.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <ErrorBoundary>
      <PlantProvider>
        <ProfileProvider>
          <UserProvider>
            <BrowserRouter>
              <Routes>
                <Route path="/" element={<App />} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route path="/about" element={<About />} />
                <Route path="/services" element={<Services />} />
                <Route path="/plants" element={<Plants />} />
                <Route path="/profile" element={<Profile />} />
                <Route path="/add_plant" element={<Add_plants />} />
                <Route path="/your_plant" element={<Yourplant />} />
                <Route path="/addtocart" element={<Addtocart />} />
                <Route path="/contact" element={<Contact />} />
              </Routes>
            </BrowserRouter>
          </UserProvider>
        </ProfileProvider>
      </PlantProvider>
    </ErrorBoundary>
  </StrictMode>
);
