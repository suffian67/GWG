import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import { AuthProvider } from "./adminPanel/features/authContext";
import Home from "./pages/Home";
import About from "./pages/About";
import ContactPage from "./pages/Contact";
// import ServicesPage from "./pages/Services";
import NotFoundPage from "./pages/NotFound";
import { SiteLayout } from '@/components/SiteLayout'
import MultiIplSkinBrighteningPage from "./pages/services/ipl";
import HydroFacialPage from "./pages/services/hydro-facial";
import LymphaticDrainageMassagePage from "./pages/services/lymphatic-massage";
import MedicalGradeFacialsPage from "./pages/services/medical-grade-facials";
import SkinBrighteningPage from "./pages/services/skin-brightening";
import MicroneedlingPage from "./pages/services/microneedling";
import DermabrasionPage from "./pages/services/dermabrasion";
import LaserHairRemovalPage from "./pages/services/laser-hair";
import AlgaePeelPage from "./pages/services/algae-peel";
import ScalpRejuvenationPage from "./pages/services/scalp-rejuvenation";
import BodyTreatmentsPage from "./pages/services/body-massage";
import PackagesSpecialOffersPage from "./pages/services/special-offers";
import { useEffect } from "react";

// import AdminBlogPage from "./adminPanel/pages/BlogForm";

function ScrollToHashElement() {
    const { pathname, hash } = useLocation();

    useEffect(() => {
        if (!hash) return;

        const scrollToElement = () => {
            const element = document.getElementById(hash.slice(1));

            if (element) {
                element.scrollIntoView({
                    behavior: "smooth",
                    block: "start",
                });
            }
        };

        // Allow the page and its components to render first
        const timeout = window.setTimeout(scrollToElement, 150);

        return () => window.clearTimeout(timeout);
    }, [pathname, hash]);

    return null;
}

function App() {
    return (
        <BrowserRouter>
            <ScrollToHashElement />
            <ToastContainer />
            <Routes>
                {/* Public website routes */}
                <Route element={<SiteLayout />}>
                    <Route path="/" element={<Home />} />
                    <Route path="/about" element={<About />} />
                    <Route path="/contact" element={<ContactPage />} />
                    {/* <Route path="/services/:slug" element={<ServicesPage />} /> */}
                    <Route path="/404" element={<NotFoundPage />} />
                    <Route path="*" element={<NotFoundPage />} />
                    <Route
                        path="/services/ipl-therapy"
                        element={<MultiIplSkinBrighteningPage />}
                    />
                    <Route
                        path="/services/hydra-facial"
                        element={<HydroFacialPage />}
                    />
                    <Route
                        path="/services/lymph-massage"
                        element={<LymphaticDrainageMassagePage />}
                    />
                    <Route
                        path="/services/medical-grade-facials"
                        element={<MedicalGradeFacialsPage />}
                    />
                    <Route
                        path="/services/skin-brightening"
                        element={<SkinBrighteningPage />}
                    />
                    <Route
                        path="/services/microneedling"
                        element={<MicroneedlingPage />}
                    />
                    <Route
                        path="/services/microdermabrasion"
                        element={<DermabrasionPage />}
                    />
                    <Route
                        path="/services/laser-hair-removal"
                        element={<LaserHairRemovalPage />}
                    />
                    <Route
                        path="/services/algae-peel"
                        element={<AlgaePeelPage />}
                    />
                    <Route
                        path="/services/scalp-rejuvenation"
                        element={<ScalpRejuvenationPage />}
                    />
                    <Route
                        path="/services/body-treatments"
                        element={<BodyTreatmentsPage />}
                    />
                    <Route
                        path="/services/special-offers"
                        element={<PackagesSpecialOffersPage />}
                    />
                </Route>

            </Routes>
        </BrowserRouter>
    );
}

export default App;
