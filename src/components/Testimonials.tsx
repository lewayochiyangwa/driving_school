import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

interface TestimonialProps {
  image: string;
  name: string;
  userName: string;
  comment: string;
}

const testimonials: TestimonialProps[] = [
  {
    image: "https://github.com/shadcn.png",
    name: "Tin Mako",
    userName: "Student Driver",
    comment: "Passed my driving test on the first try! The instructors were patient and professional. The study materials and practice tests were incredibly helpful in preparing for both theory and practical exams.",
  },
  {
    image: "https://github.com/shadcn.png",
    name: "Adzo  Muz*",
    userName: "New Driver",
    comment: "Makandigonera zvakaita nyore kutora chitambi",
  },
  {
    image: "https://github.com/shadcn.png",
    name: "Emma Thompson",
    userName: "Recent Graduate",
    comment: "The best investment I made for my future! The instructors are knowledgeable and the cars are well-maintained. I especially loved the online theory practice - it made studying so much easier.",
  },
  {
    image: "https://github.com/shadcn.png",
    name: "Leroy Chiyaz",
    userName: "Success Story",
    comment: "Professional and reliable service. I had failed my test twice before coming here, but with their expert guidance and updated Highway Code materials, I passed with confidence!",
  },
  {
    image: "https://github.com/shadcn.png",
    name: "Tinashe Chiyangwal",
    userName: "Happy Student",
    comment: "Rambai muchipusha basa kuti vamwe zvivaitire. The instructors are friendly and patient. The practice tests really helped me understand what to expect on the actual exam day.",
  },
  {
    image: "https://github.com/shadcn.png",
    name: "David Johnson",
    userName: "Proud Graduate",
    comment: "Top-notch driving education! From theory to practical, everything was explained clearly. The mock tests and feedback sessions really boosted my confidence behind the wheel.",
  },
];

export const Testimonials = () => {
  return (
    <section
      id="testimonials"
      className="container py-24 sm:py-32"
    >
      <h2 className="text-3xl md:text-4xl font-bold">
        Discover Why
        <span className="bg-gradient-to-b from-primary/60 to-primary text-transparent bg-clip-text">
          {" "}
          Students Choose{" "}
        </span>
        Our Driving School
      </h2>

      <p className="text-xl text-muted-foreground pt-4 pb-8">
        Real stories from our successful students who passed their driving tests with confidence and achieved their driving goals.
      </p>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 sm:block columns-2  lg:columns-3 lg:gap-6 mx-auto space-y-4 lg:space-y-6">
        {testimonials.map(
          ({ image, name, userName, comment }: TestimonialProps) => (
            <Card
              key={userName}
              className="max-w-md md:break-inside-avoid overflow-hidden"
            >
              <CardHeader className="flex flex-row items-center gap-4 pb-2">
                <Avatar>
                  <AvatarImage
                    alt=""
                    src={image}
                  />
                  <AvatarFallback>OM</AvatarFallback>
                </Avatar>

                <div className="flex flex-col">
                  <CardTitle className="text-lg">{name}</CardTitle>
                  <CardDescription>{userName}</CardDescription>
                </div>
              </CardHeader>

              <CardContent>{comment}</CardContent>
            </Card>
          )
        )}
      </div>
    </section>
  );
};
