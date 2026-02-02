import Footer from "@/Layouts/Components/Footer/Footer";
import Hero_Section from "@/Layouts/Components/Hero_Section/Hero_Section";
import HowItWorks from "@/Layouts/Components/HowItWorks/HowItWorks";
import Navbar from "@/Layouts/Components/Navbar/Navbar";
import Services from "@/Layouts/Components/Services/Services";
import WhyUse from "@/Layouts/Components/WhyUse/WhyUse";

export default function Home() {
  return (
    <>
      <nav>
        <Navbar />
      </nav>

      <div>
        <section>
          <Hero_Section />
        </section>
        <section>
          <Services />
        </section>
        <section>
          <WhyUse />
        </section>
        <section>
          <HowItWorks />
        </section>
      </div>

      <footer className="mt-10">
        <Footer />
      </footer>
    </>
  );
}
