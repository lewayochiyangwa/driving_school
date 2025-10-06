import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "./ui/carousel";
import { MedalIcon, MapIcon, PlaneIcon, GiftIcon } from "../components/Icons";
import Autoplay from "embla-carousel-autoplay";

interface FeatureProps {
  icon: JSX.Element;
  title: string;
  description: string;
}

const features: FeatureProps[] = [
  {
    icon: <MedalIcon />,
    title: "Automatic Driving Lessons",
    description:
      "Discover the ease of automatic driving with RED! Whether eco-conscious or facing gear-changing challenges, our expert tuition ensures a safe, comfortable, and swift journey to driving success.",
  },
  {
    icon: <MapIcon />,
    title: "Intensive Driving Lessons",
    description:
      "For those of you in a bit of a hurry to pass your test and get your driving licence, RED can offer the option of intensive driving lessons.",
  },
  {
    icon: <PlaneIcon />,
    title: "Skid Pan Driving Experience",
    description:
      "Master the art of winter driving and skid control at our dedicated skid pan driver training centre located within the stunning Donington Park race circuit.",
  },
  {
    icon: <GiftIcon />,
    title: "Manual Driving Lessons",
    description:
      "Our comprehensive lessons cover manual and automatic driving, offering expert guidance for learners of all levels.",
  },
  {
    icon: <MedalIcon />,
    title: "Driving Lesson Gift Vouchers",
    description:
      "Whether it's a friend, your child, or a relative eager to learn to drive, a RED Driving School Gift Voucher is the perfect way to support their journey.",
  },
];

export const HowItWorks = () => {
  return (
    <section
      id="services"
      className="container text-center py-24 sm:py-32"
    >
      <h2 className="text-3xl md:text-4xl font-bold ">
        Our Driving{" "}
        <span className="bg-gradient-to-b from-primary/60 to-primary text-transparent bg-clip-text">
          Lessons{" "}
        </span>
        & Services
      </h2>
      <p className="md:w-3/4 mx-auto mt-4 mb-8 text-xl text-muted-foreground">
        Choose from our comprehensive range of driving lessons and services designed to get you on the road safely and confidently.
      </p>

      <Carousel 
        className="w-full max-w-6xl mx-auto"
        plugins={[
          Autoplay({
            delay: 3000,
            stopOnInteraction: true,
          }),
        ]}
      >
        <CarouselContent className="-ml-2 md:-ml-4">
          {features.map(({ icon, title, description }: FeatureProps) => (
            <CarouselItem key={title} className="pl-2 md:pl-4 sm:basis-1/2 lg:basis-1/4">
              <Card className="bg-muted/50 h-full">
                <CardHeader>
                  <CardTitle className="grid gap-4 place-items-center">
                    {icon}
                    {title}
                  </CardTitle>
                </CardHeader>
                <CardContent>{description}</CardContent>
              </Card>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious />
        <CarouselNext />
      </Carousel>
    </section>
  );
};
