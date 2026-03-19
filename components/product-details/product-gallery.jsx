"use client";
import { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { FreeMode, Navigation, Thumbs } from "swiper/modules";
import Image from "next/image";
import "./product-gallery.scss";

const ProductGallery = ({ images }) => {
  const [thumbsSwiper, setThumbsSwiper] = useState(null);
  const [selectedImage, setSelectedImage] = useState(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  const handleImageClick = (image, index) => {
    setSelectedImage(image);
    setCurrentIndex(index);
  };

  const closeFullScreen = (event) => {
    event.stopPropagation();
    setSelectedImage(null);
  };

  const handleNextImage = (event) => {
    event.stopPropagation();
    const nextIndex = (currentIndex + 1) % images.length;
    setSelectedImage(images[nextIndex]);
    setCurrentIndex(nextIndex);
  };

  const handlePrevImage = (event) => {
    event.stopPropagation();
    const prevIndex = (currentIndex - 1 + images.length) % images.length;
    setSelectedImage(images[prevIndex]);
    setCurrentIndex(prevIndex);
  };

  return (
    <>
      <div
        className="galleryContainer bg-light mx-0 px-0"
        style={{ maxWidth: "100%", maxHeight: "80vh" }}
      >
        <Swiper
          style={{
            "--swiper-navigation-color": "grey",
            "--swiper-pagination-color": "#fff",
            height: "auto", // Dinamik yükseklik
          }}
          loop={true}
          spaceBetween={10}
          navigation={true}
          thumbs={{ swiper: thumbsSwiper }}
          modules={[FreeMode, Navigation, Thumbs]}
          className="mySwiper2 bg-light"
          onSlideChange={(swiper) => setCurrentIndex(swiper.realIndex)}
        >
          {images?.map((img, index) => (
            <SwiperSlide
              key={index}
              style={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              <Image
                alt={`Image ${index}`}
                src={img}
                width={600}
                height={0} // Dinamik yükseklik, width'e göre orantılı olacak
                onClick={() => handleImageClick(img, index)}
                style={{
                  cursor: "pointer",
                  maxWidth: "100%",
                  height: "auto", // Yükseklik otomatik olarak genişliğe göre ayarlanacak
                  objectFit: "contain",
                }}
              />
            </SwiperSlide>
          ))}
        </Swiper>
        <Swiper
          onSwiper={setThumbsSwiper}
          loop={true}
          spaceBetween={10}
          slidesPerView={5}
          freeMode={true}
          watchSlidesProgress={true}
          modules={[FreeMode, Navigation, Thumbs]}
          className="mySwiper mx-0 px-0 bg-light"
          breakpoints={{
            320: { slidesPerView: 2 },
            480: { slidesPerView: 3 },
            768: { slidesPerView: 4 },
            1024: { slidesPerView: 5 },
          }}
          style={{ height: "auto", marginTop: "10px" }} // Küçük resimlerin kapsayıcı yüksekliği
        >
          {images?.map((image, index) => (
            <SwiperSlide
              key={index}
              className="bg-info"
              onClick={() => setCurrentIndex(index)}
              style={{
                display: "flex",
                justifyContent: "center",
                border:
                  index === currentIndex
                    ? "2px solid #b13432"
                    : "2px solid darkgray",
              }}
            >
              <Image
                src={image}
                alt={`Thumbnail ${index}`}
                width={170}
                height={119}
                style={{
                  cursor: "pointer",
                  maxWidth: "100%",
                  objectFit: "cover",
                  padding: "0.5rem",
                  margin: 0,
                }}
              />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
      {selectedImage && (
        <div
          className="fullscreen-overlay"
          onClick={handleNextImage}
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100vw",
            height: "100vh",
            backgroundColor: "rgba(0, 0, 0, 0.9)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            zIndex: 1000,
          }}
        >
          <Image
            src={selectedImage}
            alt="Full Screen Image"
            width={1200}
            height={0} // Dinamik yükseklik
            style={{ maxWidth: "100%", height: "auto", objectFit: "contain" }}
          />

          {/* Çıkış butonu */}
          <button
            onClick={(e) => closeFullScreen(e)}
            style={{
              position: "absolute",
              top: "20px",
              right: "20px",
              backgroundColor: "transparent",
              border: "none",
              color: "white",
              fontSize: "30px",
              cursor: "pointer",
              zIndex: 1001,
            }}
          >
            ✕
          </button>

          {/* Sol geçiş butonu */}
          <button
            onClick={(e) => handlePrevImage(e)}
            style={{
              position: "absolute",
              left: "20px",
              backgroundColor: "transparent",
              border: "none",
              color: "white",
              fontSize: "100px",
              cursor: "pointer",
              zIndex: 1001,
            }}
          >
            ‹
          </button>

          {/* Sağ geçiş butonu */}
          <button
            onClick={(e) => handleNextImage(e)}
            style={{
              position: "absolute",
              right: "60px",
              backgroundColor: "transparent",
              border: "none",
              color: "white",
              fontSize: "100px",
              cursor: "pointer",
              zIndex: 1001,
            }}
          >
            ›
          </button>
        </div>
      )}
    </>
  );
};

export default ProductGallery;
