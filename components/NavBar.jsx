import dynamic from "next/dynamic";
import Link from "next/link";
import { useState, useEffect } from "react";
import { Six, Seven } from "./SVG/index";
import Image from "next/image";

// Dynamically import WalletMultiButton with SSR disabled
const WalletMultiButton = dynamic(
  () =>
    import("@solana/wallet-adapter-react-ui").then(
      (mod) => mod.WalletMultiButton
    ),
  { ssr: false }
);

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSticky, setIsSticky] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);

    const handleScroll = () => {
      setIsSticky(window.scrollY > 100);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const menuItems = [
    { title: "Home", path: "#home", isScrollspy: true },
    { title: "Ico Chart", path: "#chart", isScrollspy: true },
    { title: "Roadmap", path: "#roadmap", isScrollspy: true },
    { title: "Features", path: "#features", isScrollspy: true },
    { title: "About", path: "#about", isScrollspy: true },
  ];

  const handleScrollspy = (e, id) => {
    e.preventDefault();
    const element = document.querySelector(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <header className="header-area">
      <div
        className={`xb-header ${isSticky ? "sticky" : ""} bg-gray-900 border-b border-gray-800`}
        style={{
          backdropFilter: isSticky ? "blur(10px)" : "none",
          backgroundColor: isSticky
            ? "rgba(17, 24, 39, 0.85)"
            : "rgb(17, 24, 39)",
        }}
      >
        <div className="container mx-auto">
          <div className="header__wrap ul_li_between flex items-center justify-between py-4 px-4">
            <div className="header-logo">
              <Link href="/">
                <div className="flex items-center">
                  <Image
                    src="/logo.png"
                    alt="logo"
                    width={70}
                    height={40}
                    priority
                  />
                  <span className="ml-2 text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-500 to-emerald-500">
                    Solaris
                  </span>
                </div>
              </Link>
            </div>

            <div className="main-menu__wrap ul_li navbar-expand-lg hidden lg:block">
              <nav className={`main-menu ${isMobileMenuOpen ? "show" : ""}`}>
                <ul className="flex space-x-8">
                  {menuItems.map((item, index) => (
                    <li key={index} className="relative group">
                      <a
                        href={item.path}
                        className="scrollspy-btn text-gray-300 hover:text-white transition-colors duration-300 py-2 px-1 font-medium"
                        onClick={(e) => handleScrollspy(e, item.path)}
                      >
                        <span>{item.title}</span>
                        <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-purple-500 to-emerald-500 transition-all duration-300 group-hover:w-full"></span>
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>

            <div className="header-btn ul_li flex items-center space-x-4">
              {mounted && (
                <div className="wallet-button-wrapper">
                  <WalletMultiButton className="wallet-button" />
                  <style jsx>{`
                    :global(.wallet-adapter-button) {
                      background: linear-gradient(
                        to right,
                        rgb(168, 85, 247),
                        rgb(16, 185, 129)
                      ) !important;
                      border-radius: 0.5rem !important;
                    }
                  `}</style>
                </div>
              )}

              <div className="header-bar-mobile lg:hidden">
                <button
                  className="xb-nav-mobile text-white p-2 focus:outline-none"
                  onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                  aria-label="Toggle mobile menu"
                >
                  {isMobileMenuOpen ? <Six /> : <Seven />}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isMobileMenuOpen && (
        <div className="mobile-menu bg-gray-900 lg:hidden">
          <div className="container mx-auto px-4 py-4">
            <ul className="flex flex-col space-y-4">
              {menuItems.map((item, index) => (
                <li key={index} className="border-b border-gray-800 pb-2">
                  <a
                    href={item.path}
                    className="scrollspy-btn text-gray-300 hover:text-purple-500 transition-colors duration-300 block py-2"
                    onClick={(e) => handleScrollspy(e, item.path)}
                  >
                    <span>{item.title}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
