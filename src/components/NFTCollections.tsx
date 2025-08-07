"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";

import "swiper/css";
import "swiper/css/navigation";

interface NFTCollectionsProps {
  title: string;
  items: { image: string; name: string }[];
}

export default function NFTCollections({ title, items }: NFTCollectionsProps) {
  return (
    <section className='container relative'>
      <div className='flex items-center justify-between mb-4'>
        <h2 className='text-[24px] font-black italic text-yellow-400 uppercase'>
          {title}
        </h2>
        <div className='flex gap-2'>
          <button className='swiper-button-prev-custom w-9 h-9 bg-gray-700 rounded-md flex items-center justify-center text-gray-300 hover:bg-gray-600 transition'>
            <FiChevronLeft size={18} />
          </button>
          <button className='swiper-button-next-custom w-9 h-9 bg-gray-700 rounded-md flex items-center justify-center text-gray-300 hover:bg-gray-600 transition'>
            <FiChevronRight size={18} />
          </button>
        </div>
      </div>

      <Swiper
        modules={[Navigation]}
        navigation={{
          nextEl: ".swiper-button-next-custom",
          prevEl: ".swiper-button-prev-custom",
        }}
        spaceBetween={16}
        slidesPerView={3.5}
        breakpoints={{
          768: { slidesPerView: 4.5 },
          1024: { slidesPerView: 5.8 },
        }}>
        {items.map((item, index) => (
          <SwiperSlide key={index}>
            <div className='bg-gray-800 rounded-lg overflow-hidden hover:scale-105 transition-transform duration-300'>
              <img
                src={item.image}
                alt={item.name}
                className='w-full h-[180px] object-cover'
              />
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}
