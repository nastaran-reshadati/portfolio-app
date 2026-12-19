import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { PortfolioView } from "@/components/layout/PortfolioView";

export default function Home() {
  return (
    <>
      <Navbar />
      <PortfolioView />
      <Footer />
    </>
  );
}
