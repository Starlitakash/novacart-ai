import React from 'react'
import { Button } from "@/components/ui/button";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import MainLayout from "@/components/layout/MainLayout";
import Hero from "@/components/home/Hero";
import Categories from "@/components/home/Categories";
import FeaturedProducts from "@/components/home/FeaturedProducts";

const Home = () => {
  return (
    <>
     <MainLayout>
        <Hero/>
         <Categories />
         < FeaturedProducts/>
    </MainLayout>
    </>
  );
};

export default Home;
