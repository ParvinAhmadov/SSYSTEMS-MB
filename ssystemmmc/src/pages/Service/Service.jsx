import React from "react";
import HeroSection from "../../components/HeroSection";
import WhyChooseUs from "../../components/WhyChooseUs";
import SewerServicesGrid from "../../components/SewerServicesGrid";
import CustomerTestimonials from "../../components/CustomerTestimonials";

export default function ServicePage() {
  return (
    <div className="flex flex-col">
      <HeroSection />
      <WhyChooseUs />
      <SewerServicesGrid />
      <CustomerTestimonials />
    </div>
  );
}
