import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { appName } from "../../utils/helpers/constants";
import { adminNavLinks } from "./data";
import SearchBar from "./SearchBar";
import Drawer from "./Drawer";
import { IoCartOutline } from "react-icons/io5";
import { IoMdNotificationsOutline } from "react-icons/io";
import { useCart } from "../../hooks/useCart";

type Props = {
  variant?: "dark" | "light";
};

const Header = ({ variant = "dark" }: Props) => {
  const { cartItems, isLoading } = useCart();
  const cartNumber = cartItems.length;

  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);

  const isHomePage = location.pathname === "/";

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const viewportHeight = window.innerHeight;
      setScrolled(scrollY > viewportHeight * 0.5);
    };

    if (isHomePage) {
      window.addEventListener("scroll", handleScroll);
      return () => window.removeEventListener("scroll", handleScroll);
    } else {
      setScrolled(true);
    }
  }, [isHomePage]);

  const backgroundClass = () => {
    if (variant === "light") return "bg-[#E6E6E6] text-black";
    if (isHomePage && !scrolled) return "bg-none text-white";
    return "bg-admin-bg text-white";
  };

  return (
    <main
      className={`right-0 left-0 top-0 z-30 ${isHomePage ? "fixed" : "sticky"}`}
    >
      <div
        className={`flex p-[15px] sm:p-[20px] md:pb-[10px] flex-col relative transition-colors duration-300 ease-in-out ${backgroundClass()}`}
      >
        <p className="hidden font-semibold absolute left-[20px] top-[20px] text-xl lg:text-2xl h-[35px] md:flex items-center">
          {appName}
        </p>

        <div className="flex md:justify-center items-center w-full">
          <div className="flex md:hidden">
            <Drawer />
          </div>
          <SearchBar />
        </div>

        <div className="w-full justify-between items-center hidden md:flex mt-[10px] px-[30px]">
          <div className="w-[60px]" />
          <ul className="flex justify-between items-center gap-[10px] w-full max-w-[400px]">
            {adminNavLinks.slice(0, 4)?.map((item, index) => {
              const isActive =
                item?.path === "/"
                  ? item.path === location.pathname
                  : location.pathname.includes(item.path);

              return (
                <li key={index}>
                  <Link
                    to={item.path}
                    className={`px-3 py-1 rounded-md transition-all duration-200 ${
                      isActive
                        ? "text-orange-400 font-semibold"
                        : `${
                            variant === "light" ? "text-black" : "text-white "
                          } hover:text-blue-400`
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
          <div className="flex items-center justify-between w-[60px]">
            <Link
              to="/notifications"
              className={`transition-colors ${
                location.pathname === "/notifications"
                  ? "text-orange-400"
                  : " hover:text-blue-400"
              }`}
            >
              <IoMdNotificationsOutline size={25} />
            </Link>
            <Link
              to="/cart"
              className={`transition-colors relative ${
                location.pathname === "/cart"
                  ? "text-orange-400"
                  : " hover:text-blue-400"
              }`}
            >
              {(!isLoading || cartItems?.length) && (
                <span className="h-[20px] absolute -right-2 -top-2 bg-yellow-300 text-black font-semibold text-[10px] rounded-full w-[20px] flex items-center justify-center">
                  {cartNumber > 9 ? "9+" : cartNumber}
                </span>
              )}
              <IoCartOutline size={25} />
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
};

export default Header;
