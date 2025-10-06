import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import Lottie from "lottie-react";
import carsAnimation from "@/assets/Cars.json";
import { companyConfig } from "@/config/company";
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuList,
} from "@/components/ui/navigation-menu";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

import { buttonVariants } from "./ui/button";
import { Menu } from "lucide-react";
import { ModeToggle } from "./mode-toggle";
import { LogoIcon } from "./Icons";
import logo from "@/assets/logo.png";


interface RouteProps {
  href: string;
  label: string;
}

const routeList: RouteProps[] = [
    {
    href: "/",
    label: "Home",
  },
  {
    href: "#services",
    label: "Driving lessons",
  },
  {
    href: "#testimonials",
    label: "Testimonials",
  },

  {
    href: "/fundraising",
    label: "FundRaising",
  },
    {
    href: "/reading-source",
    label: "Reading Source",
  },
];

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const location = useLocation();
  const navigate = useNavigate();

  // Custom navigation handler for hash links
  const handleNavigation = (href: string) => {
    if (href.startsWith('#')) {
      // If we're not on the home page, navigate to home first, then scroll
      if (location.pathname !== '/') {
        navigate('/', { replace: true });
        // Small delay to ensure page loads before scrolling
        setTimeout(() => {
          const element = document.querySelector(href);
          if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
          }
        }, 100);
      } else {
        // If we're already on home page, just scroll
        const element = document.querySelector(href);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }
    }
  };
  return (
    <header className="sticky border-b-[1px] top-0 z-40 w-full bg-white dark:border-b-slate-700 dark:bg-background">
      <NavigationMenu className="mx-auto">
        <NavigationMenuList className="container h-14 px-4 w-screen flex justify-between ">
          <NavigationMenuItem className="font-bold flex">
             <a
                  rel="noreferrer noopener"
                  href="/"
                  className="ml-2 font-bold text-xl flex"
             
              >
                <img className="max-h-12 w-auto" src={logo} alt={companyConfig.name} />
              </a>
          </NavigationMenuItem>

          {/* mobile */}
          <span className="flex md:hidden">
            {/* <ModeToggle /> */}

            <Sheet
              open={isOpen}
              onOpenChange={setIsOpen}
            >
              <SheetTrigger className="px-2">
                <Menu
                  className="flex md:hidden h-5 w-5"
                  onClick={() => setIsOpen(true)}
                >
                  <span className="sr-only">Menu Icon</span>
                </Menu>
              </SheetTrigger>

              <SheetContent side={"left"}>
                <SheetHeader>
                  <SheetTitle className="font-bold text-xl">
                    Shadcn/React
                  </SheetTitle>
                </SheetHeader>
                <nav className="flex flex-col justify-center items-center gap-2 mt-4">
                  {routeList.map(({ href, label }: RouteProps) => (
                    href.startsWith('/') ? (
                      <Link
                        key={label}
                        to={href}
                        onClick={() => setIsOpen(false)}
                        className={buttonVariants({ variant: "ghost" })}
                      >
                        {label}
                      </Link>
                    ) : (
                      <button
                        key={label}
                        onClick={() => {
                          handleNavigation(href);
                          setIsOpen(false);
                        }}
                        className={buttonVariants({ variant: "ghost" })}
                      >
                        {label}
                      </button>
                    )
                  ))}
                  <div className="flex items-center justify-center w-[110px] p-2">
                    <Lottie 
                      animationData={carsAnimation} 
                      loop={true}
                      autoplay={true}
                      style={{ width: 108, height: 108 }}
                    />
                  </div>
                </nav>
              </SheetContent>
            </Sheet>
          </span>

          {/* desktop */}
          <nav className="hidden md:flex gap-2">
            {routeList.map((route: RouteProps, i) => (
              route.href.startsWith('/') ? (
                <Link
                  key={i}
                  to={route.href}
                  className={`text-[17px] ${buttonVariants({
                    variant: "ghost",
                  })}`}
                >
                  {route.label}
                </Link>
              ) : (
                <button
                  key={i}
                  onClick={() => handleNavigation(route.href)}
                  className={`text-[17px] ${buttonVariants({
                    variant: "ghost",
                  })}`}
                >
                  {route.label}
                </button>
              )
            ))}
          </nav>

          <div className="hidden md:flex gap-2">
            <div className="flex items-center justify-center p-2">
              <Lottie 
                animationData={carsAnimation} 
                loop={true}
                autoplay={true}
                style={{ width: 96, height: 96 }}
              />
            </div>

           {/* <ModeToggle />*/}
          </div>
        </NavigationMenuList>
      </NavigationMenu>
    </header>
  );
};
