import { Button } from "./ui/button";
import { buttonVariants } from "./ui/button";
import { HeroCards } from "./HeroCards";
import { useEffect, useRef } from "react";
import Lottie from "lottie-react";
import carsAnimation from "@/assets/Cars.json";
import driveVideo from "../assets/driveVideo.mp4";
import { companyConfig } from "@/config/company";

export const Hero = () => {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    let playPromise: Promise<void> | undefined;
    
    if (videoRef.current) {
      const video = videoRef.current;
      
      // Set video properties directly
      video.muted = true;
      video.loop = true;
      video.playsInline = true;
      
      // Small delay to ensure video is properly loaded
      const timeout = setTimeout(() => {
        if (video && video.isConnected) {
          playPromise = video.play();
          
          if (playPromise !== undefined) {
            playPromise.then(() => {
              if (video.isConnected) {
                console.log("Video is playing successfully");
              }
            }).catch((error) => {
              if (video.isConnected) {
                console.log("Video autoplay failed:", error);
                // Fallback: try to play on user interaction
                const handleUserInteraction = () => {
                  if (video.isConnected) {
                    video.play().catch(e => console.log("Manual play failed:", e));
                  }
                  document.removeEventListener('click', handleUserInteraction);
                };
                document.addEventListener('click', handleUserInteraction, { once: true });
              }
            });
          }
        }
      }, 100);
      
      return () => {
        clearTimeout(timeout);
        if (playPromise) {
          playPromise.catch(() => {
            // Ignore errors during cleanup
          });
        }
      };
    }
  }, []);
  return (
    <section id="home" className="relative container grid lg:grid-cols-2 place-items-center py-20 md:py-32 gap-10">
      {/* Video Background - Full section coverage */}
      <video
        ref={videoRef}
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        controls={false}
        disablePictureInPicture
        className="absolute inset-0 w-full h-full object-cover z-0"
      >
        <source src={driveVideo} type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      {/* Video Overlay for better text readability */}
      <div className="absolute inset-0 w-full h-full bg-white/50 z-[1]"></div>

      <div id="vidBack" className="relative text-center lg:text-start space-y-6 z-10">
        <main className="text-5xl md:text-6xl font-bold">
          <h1 className="inline">
            <span className="inline bg-gradient-to-r from-[#F596D3]  to-[#D247BF] text-transparent bg-clip-text">
              {companyConfig.name.split(' ')[0]}
            </span>{" "}
            {companyConfig.name.split(' ').slice(1).join(' ')}
          </h1>{" "}
          for{" "}
          <h2 className="inline">
            <span className="inline bg-gradient-to-r from-[#61DAFB] via-[#1fc0f1] to-[#03a3d7] text-transparent bg-clip-text">
              Safe
            </span>{" "}
            drivers
          </h2>
        </main>

        <p className="text-xl text-muted-foreground md:w-10/12 mx-auto lg:mx-0">
          {companyConfig.tagline}
        </p>

        <div className="flex flex-col md:flex-row items-center gap-4 md:gap-6">
          <Button className="w-full md:w-auto">Get Started</Button>

          <div className="flex items-center justify-center">
            <Lottie 
              animationData={carsAnimation} 
              loop={true}
              autoplay={true}
              style={{ width: 108, height: 90 }}
            />
          </div>
        </div>
      </div>

      {/* Hero cards sections */}
      <div className="relative z-10">
        <HeroCards />
      </div>

      {/* Shadow effect */}
      <div className="shadow relative z-10"></div>
    </section>
  );
};
