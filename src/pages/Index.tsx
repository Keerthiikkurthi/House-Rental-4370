import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PropertyCard from "@/components/PropertyCard";
import { Search, Home, Users, Shield, TrendingUp } from "lucide-react";

const Index = () => {
  const featuredProperties = [
    {
      title: "Modern Family House",
      location: "Downtown, New York",
      price: "$2,500",
      bedrooms: 3,
      bathrooms: 2,
      area: "1,800 sq ft",
      image: "https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=800&q=80",
      type: "rent" as const,
      available: true,
    },
    {
      title: "Luxury Apartment",
      location: "Manhattan, New York",
      price: "$3,200",
      bedrooms: 2,
      bathrooms: 2,
      area: "1,200 sq ft",
      image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&q=80",
      type: "rent" as const,
      available: true,
    },
    {
      title: "Cozy Studio",
      location: "Brooklyn, New York",
      price: "$1,800",
      bedrooms: 1,
      bathrooms: 1,
      area: "650 sq ft",
      image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&q=80",
      type: "rent" as const,
      available: true,
    },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      {/* Hero Section */}
      <section className="relative py-20 px-4" style={{ background: "var(--gradient-hero)" }}>
        <div className="container mx-auto">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-primary to-primary-glow bg-clip-text text-transparent">
              Find Your Perfect Home
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground mb-8">
              Connect with property owners and discover your dream rental or purchase. Browse thousands of verified properties.
            </p>

            {/* Search Bar */}
            <div className="flex flex-col sm:flex-row gap-3 max-w-2xl mx-auto">
              <Input
                placeholder="Search by location, property type..."
                className="flex-1 h-12"
              />
              <Button size="lg" className="h-12 px-8">
                <Search className="h-5 w-5 mr-2" />
                Search
              </Button>
            </div>

            <div className="flex flex-wrap justify-center gap-4 mt-8">
              <Link to="/auth/owner">
                <Button variant="outline" size="lg">
                  I'm an Owner
                </Button>
              </Link>
              <Link to="/auth/tenant">
                <Button size="lg">I'm a Tenant</Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 px-4 bg-secondary/30">
        <div className="container mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">Why Choose HomeRent?</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Home className="h-8 w-8 text-primary" />
              </div>
              <h3 className="font-semibold mb-2">Wide Selection</h3>
              <p className="text-sm text-muted-foreground">
                Thousands of verified properties to choose from
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="h-8 w-8 text-primary" />
              </div>
              <h3 className="font-semibold mb-2">Direct Connection</h3>
              <p className="text-sm text-muted-foreground">
                Connect directly with owners and tenants
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="h-8 w-8 text-primary" />
              </div>
              <h3 className="font-semibold mb-2">Verified Listings</h3>
              <p className="text-sm text-muted-foreground">
                All properties are verified for authenticity
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <TrendingUp className="h-8 w-8 text-primary" />
              </div>
              <h3 className="font-semibold mb-2">Best Deals</h3>
              <p className="text-sm text-muted-foreground">
                Competitive prices and great rental terms
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Properties */}
      <section className="py-16 px-4">
        <div className="container mx-auto">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-3xl font-bold">Featured Properties</h2>
            <Link to="/properties">
              <Button variant="outline">View All</Button>
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredProperties.map((property, index) => (
              <PropertyCard key={index} {...property} />
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Index;
