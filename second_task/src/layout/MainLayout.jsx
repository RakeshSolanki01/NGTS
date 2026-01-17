import React from "react";
import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Footer from "../components/Footer";
import ServicesSection from "../section/ServiceSection";
import TestimonialSection from "../section/TestimonialSection";
import TeamSection from "../section/TeamSection";
import AwardsSection from "../section/AwardsSection";
import CTASection from "../section/CTASection";
import BlogSection from "../section/BlogSection";

function MainLayout() {
  return (
    <>
      <Navbar />
      <Hero />
      <ServicesSection />
      <AwardsSection />
      <TeamSection />
      <TestimonialSection />
      <CTASection />
      <BlogSection />
      <Outlet />
      <Footer />
    </>
  );
}

export default MainLayout;
