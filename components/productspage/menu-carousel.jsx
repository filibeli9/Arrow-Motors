"use client";
import { useEffect, useState } from "react";
import MenuItem from "./menu-item";
import "./menuCarousel.scss";
import models from "./modalscategory.json";
import { usePathname, useRouter } from "next/navigation";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";

const MenuCarousel = ({ setSelectedCategory }) => {
  const pathname = usePathname();
  const router = useRouter();
  const [selectedIndex, setSelectedIndex] = useState(0);

  useEffect(() => {
    const pathnames = pathname.split("/");
    const slugFromPath = pathnames[2];
    const foundIndex = models.findIndex((category) => category.slug === slugFromPath);

    if (foundIndex !== -1) {
      setSelectedIndex(foundIndex);
      setSelectedCategory(models[foundIndex]);
    } else {
      setSelectedIndex(0);
      setSelectedCategory(models[0]);
    }
  }, [pathname, setSelectedCategory]);

  const handleItemClick = (category, index) => {
    setSelectedCategory(category);
    setSelectedIndex(index);
    router.push(`/products/${category.slug}`); // Ürün detay sayfasına yönlendir
  };

  return (
    <div className="carousel-container">
      <Swiper
        loop={true}
        modules={[Navigation]}
        spaceBetween={10}
        navigation
        onSlideChange={(swiper) => setSelectedIndex(swiper.activeIndex)}
        breakpoints={{
          320: {
            slidesPerView: 2, // Mobil ekranlar için
          },
          768: {
            slidesPerView: 3, // Tablet ve küçük ekranlar için
          },
          1024: {
            slidesPerView: 4, // Büyük ekranlar için
          },
        }}
        className="m-0 p-0"
      >
        {models.map((category, index) => (
          <SwiperSlide key={index}>
            <MenuItem
              className="m-0 p-0"
              category={category}
              onClick={() => handleItemClick(category, index)} // Tıklama olayını burada yönetiyoruz
              active={index === selectedIndex ? "active" : ""}
            />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default MenuCarousel;