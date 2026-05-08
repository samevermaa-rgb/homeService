import Navbar from "./_Component/Navbar";
import Hero from "./_Component/Hero";
import Reviews from "./_Component/Reviews";
import Footer from "./_Component/Footer";
import CommonEnquiryForm from "./_Component/CommonEnquiryForm";
// import CTASection from "./_Component/CTASection";


export default function Home() {  
  return (
    <>
      <Navbar />
      <Hero />
      <Reviews />

      {/* <CTASection /> */}
      <CommonEnquiryForm />
      <Footer />  
      
    </>
  );
}