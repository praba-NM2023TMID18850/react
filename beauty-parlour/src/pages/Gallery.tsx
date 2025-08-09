import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

// 🖼️ Import images from src/assets
import bridal from "../assets/bride.jpg";
import hair from "../assets/hair.jpg";
import facial from "../assets/facial.jpg";
import nails from "../assets/nails.jpg";
import spa from "../assets/spa.jpg";


interface GalleryItem {
  image: string;
  name: string;
}

// 🖼️ Use imported images here
const galleryItems: GalleryItem[] = [
  { image: bridal, name: "Bridal Makeup" },
  { image: hair, name: "Hair Styling" },
  { image: facial, name: "Facial Treatment" },
  { image: nails, name: "Nail Art" },
  { image: spa, name: "Spa Services" },
];

const GalleryPage: React.FC = () => {
  const settings = {
    dots: true,
    infinite: true,
    speed: 800,
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 2500,
    responsive: [
      { breakpoint: 1024, settings: { slidesToShow: 2 } },
      { breakpoint: 768, settings: { slidesToShow: 1 } },
    ],
  };

  return (
    <div className="py-10 bg-pink-50" id="gallery">
      <h2 className="text-3xl font-bold text-center text-pink-600 mb-8">
        Our Gallery
      </h2>
      <div className="bg-white shadow-md rounded-lg overflow-hidden h-[300px] flex flex-col justify-between">
        <Slider {...settings}>
  {galleryItems.map((item, index) => (
    <div key={index} className="px-2">
      <div className="bg-white shadow-md rounded-lg overflow-hidden h-[300px] flex flex-col justify-evenly">
        <div className="overflow-hidden">
          <img
            src={item.image}
            alt={item.name}
            className="w-full h-60 object-cover mx-auto rounded-lg transform transition-transform duration-300 hover:scale-110"
          />
        </div>
        <div className="text-center py-2 text-pink-700 font-semibold text-lg">
          {item.name}
        </div>
      </div>
    </div>
  ))}
</Slider>

      </div>
    </div>
  );
};

export default GalleryPage;
