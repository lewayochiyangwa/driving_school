// Company configuration - Update these values to customize for different clients
export const companyConfig = {
  // Basic company information
  name: "BLUE STAR Driving School",
  tagline: "Learn to drive with confidence through our comprehensive driving lessons and expert instruction.",
  
  // SEO & Meta Information
  seo: {
    title: "BLUE STAR Driving School - Professional Driving Lessons",
    description: "Learn to drive with confidence at BLUE STAR Driving School. Professional driving instruction with expert instructors and proven results.",
    keywords: "driving school, driving lessons, learn to drive, driving instructor, blue star",
    ogImage: "./src/assets/logo.png"
  },
  
  // Contact information
  phone: "+263 776 233 322",
  email: "info@bluestar.academy.org.zw",
  address: "Room 21, Second Floor Azhari House, Cnr Jason Moyo & Mbuya Nehanda",

  // Social media links
  social: {
    facebook: "https://www.facebook.com/maximumdrivingschool",
    instagram: "https://www.instagram.com/maximumdrivingschool",
    linkedin: "https://www.linkedin.com/company/maximumdrivingschool",
    twitter: "https://twitter.com/maximumdriving"
  },
  
  // Business details
  yearsOfExperience: "15+",
  studentsGraduated: "5000+",
  passRate: "95%",
  
  // Theme Configuration
  theme: {
    colors: {
      primary: "#2563eb", // Blue color
      primaryHover: "#1d4ed8", // Darker blue for hover
      secondary: "#64748b",
      accent: "#0ea5e9",
      background: "#ffffff",
      text: "#1f2937"
    },
    buttons: {
      primary: {
        background: "#2563eb",
        hover: "#1d4ed8",
        text: "#ffffff"
      },
      secondary: {
        background: "#f1f5f9",
        hover: "#e2e8f0",
        text: "#475569"
      }
    }
  },
  
  // Features/Services
  features: {
    title: "Why Choose Us",
    subtitle: "Professional driving instruction with proven results"
  },
  
  // Pricing
  pricing: {
    basic: {
      name: "Basic Package",
      price: "$299",
      description: "Perfect for beginners"
    },
    standard: {
      name: "Standard Package", 
      price: "$499",
      description: "Most popular choice"
    },
    premium: {
      name: "Premium Package",
      price: "$699",
      description: "Complete driving mastery"
    }
  },

  // Hero Cards Data
  heroCards: {
    testimonial: {
      name: "Tino",
      message: "Thank you CHITS Driving School, andina kunetseka kutora license",
      avatar: "https://github.com/shadcn.png"
    },
    instructor: {
      name: "Doe Chamu",
      position: "Driving Inspector",
      description: "Anyone who did a course with CHITS Driving School never had any hardships in passing their VID road and drums test.",
      avatar: "https://i.pravatar.cc/150?img=58"
    },
    promotion: {
      title: "x 3 Free",
      description: "What they sell you, we give it for free. Just Register !",
      benefits: ["Free Latest Questions", "Free Exams", "Free Latest Signs"]
    },
    service: {
      title: "One Free Car Hire",
      description: "Get a free car hire after completion."
    }
  }
};

export default companyConfig;
