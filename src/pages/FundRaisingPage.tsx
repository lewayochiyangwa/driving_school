export const FundRaisingPage = () => {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <section className="container mx-auto px-4 py-20">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            Fund<span className="bg-gradient-to-r from-primary/60 to-primary text-transparent bg-clip-text">Raising</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Support our driving school's mission to provide quality education and make driving accessible to everyone in our community.
          </p>
        </div>

        {/* Fundraising Goals */}
        <div className="grid md:grid-cols-2 gap-12 mb-16">
          <div className="space-y-6">
            <h2 className="text-3xl font-bold">Our Mission</h2>
            <p className="text-lg text-muted-foreground">
              We believe that everyone should have access to quality driving education. Your support helps us:
            </p>
            <ul className="space-y-3">
              <li className="flex items-center gap-3">
                <div className="w-2 h-2 bg-primary rounded-full"></div>
                <span>Provide scholarships for underprivileged students</span>
              </li>
              <li className="flex items-center gap-3">
                <div className="w-2 h-2 bg-primary rounded-full"></div>
                <span>Upgrade our vehicle fleet with modern safety features</span>
              </li>
              <li className="flex items-center gap-3">
                <div className="w-2 h-2 bg-primary rounded-full"></div>
                <span>Expand our training facilities</span>
              </li>
              <li className="flex items-center gap-3">
                <div className="w-2 h-2 bg-primary rounded-full"></div>
                <span>Support community road safety programs</span>
              </li>
            </ul>
          </div>

          <div className="bg-muted/50 p-8 rounded-lg">
            <h3 className="text-2xl font-bold mb-4">Current Campaign</h3>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between mb-2">
                  <span>New Training Vehicles</span>
                  <span className="font-semibold">$75,000 / $100,000</span>
                </div>
                <div className="w-full bg-muted rounded-full h-3">
                  <div className="bg-primary h-3 rounded-full" style={{ width: '75%' }}></div>
                </div>
              </div>
              <p className="text-sm text-muted-foreground">
                Help us purchase new dual-control vehicles with the latest safety technology.
              </p>
            </div>
          </div>
        </div>

        {/* Donation Options */}
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold mb-8">How You Can Help</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-card p-6 rounded-lg border">
              <h3 className="text-xl font-semibold mb-4">Individual Donation</h3>
              <p className="text-muted-foreground mb-4">
                Make a one-time or recurring donation to support our programs.
              </p>
              <button className="w-full bg-primary text-primary-foreground px-6 py-3 rounded-md hover:bg-primary/90">
                Donate Now
              </button>
            </div>
            
            <div className="bg-card p-6 rounded-lg border">
              <h3 className="text-xl font-semibold mb-4">Corporate Sponsorship</h3>
              <p className="text-muted-foreground mb-4">
                Partner with us and get your brand featured on our vehicles and materials.
              </p>
              <button className="w-full bg-primary text-primary-foreground px-6 py-3 rounded-md hover:bg-primary/90">
                Learn More
              </button>
            </div>
            
            <div className="bg-card p-6 rounded-lg border">
              <h3 className="text-xl font-semibold mb-4">Equipment Donation</h3>
              <p className="text-muted-foreground mb-4">
                Donate vehicles, equipment, or materials to directly support our training.
              </p>
              <button className="w-full bg-primary text-primary-foreground px-6 py-3 rounded-md hover:bg-primary/90">
                Contact Us
              </button>
            </div>
          </div>
        </div>

        {/* Impact Stories */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-center mb-12">Your Impact</h2>
          <div className="grid md:grid-cols-2 gap-12">
            <div className="space-y-4">
              <div className="bg-muted/30 p-6 rounded-lg">
                <p className="text-lg italic mb-4">
                  "Thanks to the scholarship program, I was able to get my license and now work as a delivery driver. This has completely changed my life!"
                </p>
                <p className="font-semibold">- Sarah M., Scholarship Recipient</p>
              </div>
            </div>
            
            <div className="space-y-4">
              <div className="bg-muted/30 p-6 rounded-lg">
                <p className="text-lg italic mb-4">
                  "The new vehicles with advanced safety features gave me confidence during my lessons. I passed on my first try!"
                </p>
                <p className="font-semibold">- James T., Recent Graduate</p>
              </div>
            </div>
          </div>
        </div>

        {/* Contact Information */}
        <div className="text-center bg-muted/30 p-8 rounded-lg">
          <h2 className="text-2xl font-bold mb-4">Get Involved</h2>
          <p className="text-lg text-muted-foreground mb-6">
            Ready to support our mission? Contact us to learn more about donation opportunities.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-primary text-primary-foreground px-8 py-3 rounded-md hover:bg-primary/90">
              Email Us
            </button>
            <button className="border border-primary text-primary px-8 py-3 rounded-md hover:bg-primary/10">
              Call (555) 123-4567
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
