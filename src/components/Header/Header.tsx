import { useState } from "react";
import { Link, NavLink } from "react-router";
import { Menu, X, Search, ShoppingBag } from "lucide-react";

// const navItems = ["About", "Shop", "Wishlist"];
const navItems = [
    { name: "About", path: "/about" },
    { name: "Shop", path: "/products" },
    { name: "Wishlist", path: "/wishlist" },
];

const Header = () => {
    const [mobileMenu, setMobileMenu] = useState(false);

    return (
        <header className="w-full border-b border-(--color-border) bg-[#f6f4ef]">
            <div className="mx-auto flex h-20 max-w-[1600px] items-center justify-between px-4 sm:px-6 lg:px-10">
                {/* Mobile Menu Button */}
                <button
                    onClick={() => setMobileMenu(!mobileMenu)}
                    className="flex lg:hidden cursor-pointer hover:opacity-60"
                    aria-label="Menu"
                >
                    {mobileMenu ? (
                        <X className="h-6 w-6 text-neutral-800" />
                    ) : (
                        <Menu className="h-6 w-6 text-neutral-800" />
                    )}
                </button>

                {/* Desktop Navigation */}
                <nav className="hidden items-center gap-8 xl:gap-12 lg:flex">
                    {navItems.map((item) => (
                        <NavLink
                            key={item.name}
                            to={item.path}
                            className="text-[15px] font-normal text-neutral-800 transition hover:opacity-60 cursor-pointer"
                        >
                            {item.name}
                        </NavLink>
                    ))}
                </nav>

                {/* Logo */}
                <Link
                    to="/"
                    className="absolute left-1/2 -translate-x-1/2 cursor-pointer"
                >
                    <h1 className="font-serif text-2xl tracking-wide text-black md:text-3xl">
                        OBJEKT
                        <span className="ml-1 align-super text-[10px] tracking-[3px]">
                            26
                        </span>
                    </h1>
                </Link>

                {/* Right Actions */}
                <div className="flex items-center gap-3 md:gap-5">
                    {/* Dark Button */}
                    <button className="hidden rounded-full border border-(--color-border) px-5 py-2 text-xs font-medium tracking-[3px] text-neutral-800 transition hover:bg-black hover:text-white lg:block cursor-pointer">
                        DARK
                    </button>

                    <button className="cursor-pointer">
                        <Search className="h-5 w-5 text-neutral-800" />
                    </button>

                    <button className="relative cursor-pointer">
                        <ShoppingBag className="h-5 w-5 text-neutral-800" />

                        <span className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-[#b66347] text-[10px] font-medium text-white">
                            3
                        </span>
                    </button>
                </div>
            </div>

            {/* Mobile/Tablet Menu */}
            <div
                className={`overflow-hidden transition-all duration-300 lg:hidden ${
                    mobileMenu
                        ? "max-h-[400px] border-t border-neutral-200"
                        : "max-h-0"
                }`}
            >
                <nav className="flex flex-col bg-[#f6f4ef] px-6 py-4">
                    {navItems.map((item) => (
                        <NavLink
                            key={item.name}
                            to={item.path}
                            className="border-b border-neutral-200 py-4 text-left text-lg hover:opacity-60 text-neutral-800"
                        >
                            {item.name}
                        </NavLink>
                    ))}

                    <button className="mt-5 rounded-full border border-(--color-border) px-5 py-3 text-sm tracking-[3px] cursor-pointer">
                        DARK
                    </button>
                </nav>
            </div>
        </header>
    );
};

export default Header;
