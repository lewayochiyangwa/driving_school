import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Badge } from "./ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter,
} from "@/components/ui/card";
import { Check, Linkedin } from "lucide-react";
import { LightBulbIcon } from "./Icons";
import { GitHubLogoIcon } from "@radix-ui/react-icons";
import { useState, useEffect } from "react";
import { companyConfig } from "@/config/company";

export const HeroCards = () => {
  const [visibleCards, setVisibleCards] = useState<number[]>([]);

  useEffect(() => {
    // Shuffle and animate cards on load
    const cardIndices = [0, 1, 2, 3]; // Indices for each card
    const shuffledIndices = [...cardIndices].sort(() => Math.random() - 0.5);
    
    shuffledIndices.forEach((index, i) => {
      setTimeout(() => {
        setVisibleCards(prev => [...prev, index]);
      }, i * 300 + 500); // 300ms delay between each card, start after 500ms
    });
  }, []);
  return (
    <div className="hidden lg:flex flex-row flex-wrap gap-8 relative w-[700px] h-[500px]">
      {/* Testimonial */}
      <Card className={`absolute w-[340px] -top-[15px] drop-shadow-xl shadow-black/10 dark:shadow-white/10 transition-all duration-700 ease-out ${
        visibleCards.includes(0) 
          ? 'opacity-100 translate-y-0 rotate-0' 
          : 'opacity-0 translate-y-8 -rotate-12'
      }`}>
        <CardHeader className="flex flex-row items-center gap-4 pb-2">
          <Avatar>
            <AvatarImage
              alt=""
              src={companyConfig.heroCards.testimonial.avatar}
            />
            <AvatarFallback>{companyConfig.heroCards.testimonial.name.substring(0, 2)}</AvatarFallback>
          </Avatar>

          <div id="herotestimony" className="flex flex-col">
             
            <CardTitle className="text-lg">{companyConfig.heroCards.testimonial.name}</CardTitle>
           
          </div>
        </CardHeader>

        <CardContent>{companyConfig.heroCards.testimonial.message}</CardContent>
      </Card>

      {/* Team */}
      <Card className={`absolute right-[20px] top-4 w-80 flex flex-col justify-center items-center drop-shadow-xl shadow-black/10 dark:shadow-white/10 transition-all duration-700 ease-out ${
        visibleCards.includes(1) 
          ? 'opacity-100 translate-y-0 rotate-0' 
          : 'opacity-0 translate-y-8 rotate-12'
      }`}>
        <CardHeader className="mt-8 flex justify-center items-center pb-2">
          <img
            src={companyConfig.heroCards.instructor.avatar}
            alt="user avatar"
            className="absolute grayscale-[0%] -top-12 rounded-full w-24 h-24 aspect-square object-cover"
          />
          <CardTitle className="text-center">{companyConfig.heroCards.instructor.name}</CardTitle>
          <CardDescription className="font-normal text-primary">
            {companyConfig.heroCards.instructor.position}
          </CardDescription>
        </CardHeader>

        <CardContent className="text-center pb-2">
          <p>
           {companyConfig.heroCards.instructor.description}
          </p>
        </CardContent>

        <CardFooter>
          <div>
            <a
              rel="noreferrer noopener"
              href="https://github.com/leoMirandaa"
              target="_blank"
              className={buttonVariants({
                variant: "ghost",
                size: "sm",
              })}
            >
              <span className="sr-only">Github icon</span>
              <GitHubLogoIcon className="w-5 h-5" />
            </a>
            <a
              rel="noreferrer noopener"
              href="https://twitter.com/leo_mirand4"
              target="_blank"
              className={buttonVariants({
                variant: "ghost",
                size: "sm",
              })}
            >
              <span className="sr-only">X icon</span>
              <svg
                role="img"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
                className="fill-foreground w-5 h-5"
              >
                <title>X</title>
                <path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z" />
              </svg>
            </a>

            <a
              rel="noreferrer noopener"
              href="https://www.linkedin.com/in/leopoldo-miranda/"
              target="_blank"
              className={buttonVariants({
                variant: "ghost",
                size: "sm",
              })}
            >
              <span className="sr-only">Linkedin icon</span>
              <Linkedin size="20" />
            </a>
          </div>
        </CardFooter>
      </Card>

      {/* Pricing */}
      <Card className={`absolute top-[150px] left-[50px] w-72 drop-shadow-xl shadow-black/10 dark:shadow-white/10 transition-all duration-700 ease-out ${
        visibleCards.includes(2) 
          ? 'opacity-100 translate-x-0 scale-100' 
          : 'opacity-0 -translate-x-8 scale-95'
      }`}>
        <CardHeader>
          <CardTitle className="flex item-center justify-between">
           {companyConfig.heroCards.promotion.title}
            <Badge
              variant="secondary"
              className="text-sm text-primary"
            >
              Most popular
            </Badge>
          </CardTitle>
        

          <CardDescription>
           {companyConfig.heroCards.promotion.description}
          </CardDescription>
        </CardHeader>

        <CardContent>
          <Button className="w-full">Start Free Trial</Button>
        </CardContent>

        <hr className="w-4/5 m-auto mb-4" />

        <CardFooter className="flex">
          <div className="space-y-4">
            {companyConfig.heroCards.promotion.benefits.map(
              (benefit: string) => (
                <span
                  key={benefit}
                  className="flex"
                >
                  <Check className="text-green-500" />{" "}
                  <h3 className="ml-2">{benefit}</h3>
                </span>
              )
            )}
          </div>
        </CardFooter>
      </Card>

      {/* Service */}
      <Card className={`absolute w-[350px] -right-[10px] bottom-[35px] drop-shadow-xl shadow-black/10 dark:shadow-white/10 transition-all duration-700 ease-out ${
        visibleCards.includes(3) 
          ? 'opacity-100 translate-x-0 rotate-0' 
          : 'opacity-0 translate-x-8 rotate-6'
      }`}>
        <CardHeader className="space-y-1 flex md:flex-row justify-start items-start gap-4">
          <div className="mt-1 bg-primary/20 p-1 rounded-2xl">
            <LightBulbIcon />
          </div>
          <div>
            <CardTitle>{companyConfig.heroCards.service.title}</CardTitle>
            <CardDescription className="text-md mt-2">
             {companyConfig.heroCards.service.description}
            </CardDescription>
          </div>
        </CardHeader>
      </Card>
    </div>
  );
};
