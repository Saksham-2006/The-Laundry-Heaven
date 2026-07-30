import AppRoutes from "./routes/AppRoutes";
import PillNav from "./components/PillNav/PillNav";
import logo from './assets/logo.svg';
import DotGrid from './components/DotGrid/DotGrid';
import Footer from "./components/Footer/Footer";
import QuickMenue from "./components/QuickMenue/QuickMenue";

function App() {

    return (
        <>
            <div className="fixed inset-0 -z-99">
                <div style={{ width: '100%', height: '600px', position: 'relative' }}>
                    <DotGrid
                        dotSize={3.5}
                        gap={15}
                        baseColor="#818181"
                        activeColor="#14b8a6"
                        proximity={120}
                        shockRadius={250}
                        shockStrength={5}
                        resistance={750}
                        returnDuration={1.5}
                    />
                </div>
            </div>
            <div className="flex justify-center fixed w-full top-3 z-99">
                <PillNav
                    logo={logo}
                    logoAlt="Company Logo"
                    items={[
                        { label: 'Home', href: '/' },
                        { label: 'About', href: '/about' },
                        { label: 'Services', href: '/services' },
                        { label: 'Gallery', href: '/gallery' },
                        { label: 'Contact', href: '/contact' }
                    ]}
                    activeHref="/"
                    className="custom-nav"
                    ease="power2.easeOut"
                    baseColor="#000000"
                    pillColor="#ffffff"
                    hoveredPillTextColor="#ffffff"
                    pillTextColor="#000000"
                    theme="light"
                    initialLoadAnimation={false}
                />
            </div>
            <div className="fixed p-3 bottom-0 right-0 z-99">
                <QuickMenue></QuickMenue>
            </div>
            <AppRoutes />
            <Footer></Footer>
        </>

    )

}

export default App;