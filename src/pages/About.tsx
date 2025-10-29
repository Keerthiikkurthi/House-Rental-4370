import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Target, Eye, Award } from "lucide-react";

const About = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <div className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold mb-6 text-center">About HomeRent</h1>
          <p className="text-lg text-muted-foreground text-center mb-12">
            Your trusted partner in finding the perfect home
          </p>

          <div className="mb-12">
            <img
              src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=1200&q=80"
              alt="Modern homes"
              className="w-full h-64 object-cover rounded-lg shadow-lg"
            />
          </div>

          <div className="prose max-w-none mb-12">
            <h2 className="text-2xl font-bold mb-4">Our Story</h2>
            <p className="text-muted-foreground mb-4">
              HomeRent was founded with a simple mission: to make finding and renting properties easier, 
              faster, and more transparent for everyone. We understand that finding the right home is one 
              of life's most important decisions, and we're here to help make that process as smooth as possible.
            </p>
            <p className="text-muted-foreground mb-4">
              Our platform connects property owners directly with potential tenants, eliminating unnecessary 
              middlemen and reducing costs. Whether you're a landlord looking to list your property or a 
              tenant searching for your next home, HomeRent provides all the tools you need in one place.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <Card>
              <CardContent className="pt-6">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                  <Target className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold text-lg mb-2">Our Mission</h3>
                <p className="text-sm text-muted-foreground">
                  To simplify the rental process and create a transparent marketplace 
                  where property owners and tenants can connect directly.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                  <Eye className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold text-lg mb-2">Our Vision</h3>
                <p className="text-sm text-muted-foreground">
                  To become the most trusted and user-friendly platform for property 
                  rentals, making home finding accessible to everyone.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                  <Award className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold text-lg mb-2">Our Values</h3>
                <p className="text-sm text-muted-foreground">
                  Transparency, trust, and excellent customer service are at the core 
                  of everything we do.
                </p>
              </CardContent>
            </Card>
          </div>

          <div className="bg-primary/5 rounded-lg p-8 text-center">
            <h2 className="text-2xl font-bold mb-4">Join Our Community</h2>
            <p className="text-muted-foreground mb-6">
              Whether you're looking to list your property or find your next home, 
              HomeRent is here to help you every step of the way.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
              <div>
                <p className="text-3xl font-bold text-primary mb-1">10,000+</p>
                <p className="text-sm text-muted-foreground">Properties Listed</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-primary mb-1">25,000+</p>
                <p className="text-sm text-muted-foreground">Happy Tenants</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-primary mb-1">5,000+</p>
                <p className="text-sm text-muted-foreground">Property Owners</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default About;
