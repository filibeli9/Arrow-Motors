import Products from "@/components/homepage/products";
import CustomersGallery from "@/components/homepage/customers-gallery";
import Slider from "@/components/homepage/slider";
import ContentSection from "@/components/homepage/content-section/contentSection";

export default function Home() {
  return (
    <main>
      <Slider/>
      <Products />
      <ContentSection/>
      <CustomersGallery/>
    </main>
  );
}
