import React, { useEffect, useState, Suspense, lazy } from 'react'

// Lazy load components for better performance
const Header = lazy(() => import('./components/Header'));
const HeroSection = lazy(() => import('./components/HeroSection'));
const ServicesSection = lazy(() => import('./components/ServicesSection'));
const ProjectsSection = lazy(() => import('./components/ProjectsSection'));
const AboutSection = lazy(() => import('./components/AboutSection'));
const CTASection = lazy(() => import('./components/CTASection'));
const Footer = lazy(() => import('./components/Footer'));
const Modal = lazy(() => import('./components/Modal'));
const FloatingCTA = lazy(() => import('./components/FloatingCTA'));

const Home = () => {
    const [clickCount, setClickCount] = useState(0);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [activeSection, setActiveSection] = useState("hero");

    const handleClick = () => {
        if (clickCount === 0) {
            document.getElementById('cta')?.scrollIntoView({ behavior: 'smooth' });
            setClickCount(1);
        } else {
            setIsModalOpen(true);
        }
    };

    const handleCloseModal = () => {
        setIsModalOpen(false);
        setClickCount(0);
    };

    // IntersectionObserver for active section
    useEffect(() => {
        const sections = document.querySelectorAll("section[id]");
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        setActiveSection(entry.target.id);
                    }
                });
            },
            { threshold: 0.6 }
        );

        sections.forEach((section) => observer.observe(section));
        return () => sections.forEach((section) => observer.unobserve(section));
    }, []);

    return (
        <div className="font-sans text-gray-900">
            <Suspense fallback={<div className="h-screen bg-gray-900 flex items-center justify-center"><div className="text-white">Loading...</div></div>}>
                <Header activeSection={activeSection} setActiveSection={setActiveSection} />
            </Suspense>

            <Suspense fallback={<div className="h-screen bg-gray-900 flex items-center justify-center"><div className="text-white">Loading Hero...</div></div>}>
                <HeroSection setIsModalOpen={setIsModalOpen} />
            </Suspense>

            <Suspense fallback={<div className="h-96 bg-gray-900 flex items-center justify-center"><div className="text-white">Loading Services...</div></div>}>
                <ServicesSection />
            </Suspense>

            <Suspense fallback={<div className="h-96 bg-gray-900 flex items-center justify-center"><div className="text-white">Loading Projects...</div></div>}>
                <ProjectsSection />
            </Suspense>

            <Suspense fallback={<div className="h-96 bg-gray-900 flex items-center justify-center"><div className="text-white">Loading About...</div></div>}>
                <AboutSection />
            </Suspense>

            <Suspense fallback={<div className="h-96 bg-gray-900 flex items-center justify-center"><div className="text-white">Loading CTA...</div></div>}>
                <CTASection setIsModalOpen={setIsModalOpen} />
            </Suspense>

            <Suspense fallback={<div className="h-32 bg-gray-900 flex items-center justify-center"><div className="text-white">Loading Footer...</div></div>}>
                <Footer />
            </Suspense>

            <Suspense fallback={null}>
                <FloatingCTA handleClick={handleClick} />
            </Suspense>

            <Suspense fallback={null}>
                <Modal isModalOpen={isModalOpen} handleCloseModal={handleCloseModal} />
            </Suspense>
        </div>
    )
}

export default Home
