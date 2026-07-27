import { Button } from "@/components/ui/button";

const Hero = () => {
  return (
    <section className="bg-slate-100 py-20">
      <div className="mx-auto max-w-7xl px-6 text-center">

        <h1 className="text-5xl font-bold">
          Shop Smarter with NovaCart AI
        </h1>

        <p className="mt-6 text-lg text-gray-600">
          Discover thousands of products from trusted vendors in one place.
        </p>

        <Button className="mt-8">
          Shop Now
        </Button>

      </div>
    </section>
  );
};

export default Hero;