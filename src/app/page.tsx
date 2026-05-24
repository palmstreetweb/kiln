import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Process from "@/components/Process";
import Catalog from "@/components/Catalog";
import Workshops from "@/components/Workshops";
import Makers from "@/components/Makers";
import Schedule from "@/components/Schedule";
import Order from "@/components/Order";
import Faq from "@/components/Faq";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Nav />
      <main className="flex-grow">
        <Hero />
        <Process />
        <Catalog />
        <Workshops />
        <Makers />
        <Schedule />
        <Order />
        <Faq />
      </main>
      <Footer />
    </>
  );
}
