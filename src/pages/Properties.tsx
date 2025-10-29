import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PropertyCard from "@/components/PropertyCard";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Search, SlidersHorizontal } from "lucide-react";

const Properties = () => {
  const properties = [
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
    {
      title: "Spacious Villa",
      location: "Queens, New York",
      price: "$450,000",
      bedrooms: 4,
      bathrooms: 3,
      area: "2,500 sq ft",
      image: "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=800&q=80",
      type: "sale" as const,
      available: true,
    },
    {
      title: "Downtown Loft",
      location: "Manhattan, New York",
      price: "$2,800",
      bedrooms: 2,
      bathrooms: 1,
      area: "1,100 sq ft",
      image: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&q=80",
      type: "rent" as const,
      available: true,
    },
    {
      title: "Family Townhouse",
      location: "Brooklyn, New York",
      price: "$3,500",
      bedrooms: 4,
      bathrooms: 3,
      area: "2,200 sq ft",
      image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&q=80",
      type: "rent" as const,
      available: false,
    },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <div className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-8">Available Properties</h1>

        {/* Filters */}
        <div className="bg-card rounded-lg p-6 mb-8 shadow-sm border border-border">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="md:col-span-2">
              <Input
                placeholder="Search by location or property name..."
                className="w-full"
              />
            </div>
            <Select>
              <SelectTrigger>
                <SelectValue placeholder="Property Type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                <SelectItem value="house">House</SelectItem>
                <SelectItem value="apartment">Apartment</SelectItem>
                <SelectItem value="villa">Villa</SelectItem>
                <SelectItem value="studio">Studio</SelectItem>
              </SelectContent>
            </Select>
            <Select>
              <SelectTrigger>
                <SelectValue placeholder="For Rent/Sale" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All</SelectItem>
                <SelectItem value="rent">For Rent</SelectItem>
                <SelectItem value="sale">For Sale</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="flex gap-4 mt-4">
            <Button className="flex-1">
              <Search className="h-4 w-4 mr-2" />
              Search
            </Button>
            <Button variant="outline">
              <SlidersHorizontal className="h-4 w-4 mr-2" />
              More Filters
            </Button>
          </div>
        </div>

        {/* Results Count */}
        <div className="mb-6">
          <p className="text-muted-foreground">
            Showing <span className="font-semibold text-foreground">{properties.length}</span> properties
          </p>
        </div>

        {/* Properties Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {properties.map((property, index) => (
            <PropertyCard key={index} {...property} />
          ))}
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Properties;
