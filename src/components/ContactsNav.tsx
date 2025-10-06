import { useState } from "react";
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

import { GitHubLogoIcon } from "@radix-ui/react-icons";
import {Button, buttonVariants} from "./ui/button";
import { Menu } from "lucide-react";
import { ModeToggle } from "./mode-toggle";
import { LogoIcon } from "./Icons";
import call from "../assets/pilot.png";
import email from "@/assets/email.png";
import {FaMailchimp, FaPhone} from "react-icons/fa";
import {FaLetterboxd} from "react-icons/fa6";
import {MdEmail} from "react-icons/md";
import { companyConfig } from "@/config/company";
interface RouteProps {
  href: string;
  label: string;
}

const routeList: RouteProps[] = [
  {
    href: "#home",
    label: "Home",
  },
  {
    href: "#services",
    label: "Services",
  },
  {
    href: "#features",
    label: "Features",
  },
  {
    href: "#testimonials",
    label: "Testimonials",
  },
  {
    href: "#pricing",
    label: "Pricing",
  },
  {
    href: "#faq",
    label: "FAQ",
  },
];

export const ContactsNav = ({ onAiChatClick }: { onAiChatClick: () => void }) => {
  const [isOpen, setIsOpen] = useState<boolean>(false);





  return (
      <header className="sticky top-0 z-40 w-full bg-white dark:border-b-slate-700 dark:bg-background">
        <NavigationMenu className="mx-auto">
          <NavigationMenuList className="container h-14 px-4 w-screen flex justify-between">
            <NavigationMenuItem className="font-bold flex">
             
            </NavigationMenuItem>

            {/* Desktop */}
            <nav className="hidden md:flex gap-2">
              <div className="flex items-center">
                <div className="block lg:w-auto">
                  <div className="flex">
                    <div className="flex items-center py-4 md:py-4">
                      <div className="text">
                        <div className="flex items-center lg:w-auto">
                        <span>
                          <FaPhone />
                        </span>
                          <span className="ml-3 font-bold">Call</span>
                        </div>
                        <span>
                        <a href={`tel:${companyConfig.phone}`}>{companyConfig.phone}</a>
                      </span>
                      </div>
                    </div>
                    <div className="flex items-center ml-10 py-4 md:py-4">
                      <div className="text">
                        <div className="flex items-center lg:w-auto">
                        <span>
                          <MdEmail />
                        </span>
                          <span className="ml-3 font-bold">Email</span>
                        </div>
                        <span>
                        <a href={`mailto:${companyConfig.email}`}>{companyConfig.email}</a>
                      </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </nav>

            <div className="md:flex gap-8">
              <Button className="w-full md:w-full">Get Started</Button>
            </div>
          </NavigationMenuList>
        </NavigationMenu>
      </header>
  );
};
