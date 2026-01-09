import BookService from "./components/BookService";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import Navbar from "./components/Navbar";
import Products from "./components/Products";
import Services from "./components/Services";
import WhatsAppButton from "./components/WhatsAppButton";

function App() {
  return (
    <>
      
      <Navbar/>
     <Hero/>
     <Services/>
      <Products/>
      <BookService/>

      <Footer/>
      <WhatsAppButton/>
    </>
  );
}

export default App;