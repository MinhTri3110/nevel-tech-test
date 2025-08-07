"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";

import "swiper/css";
import "swiper/css/navigation";

const nftDrops = [
  { image: "/images/nft-drops.png", name: "NFT Drops" },
  { image: "/images/nft-drops.png", name: "NFT Drops 2" },
  { image: "/images/nft-drops.png", name: "NFT Drops 3" },
];

const hotNFT = { image: "/images/hot-nft.png", name: "Hot NFT" };
const promotion = { image: "/images/promotion.png", name: "Promotion" };

export default function NFTSection() {
  return (
    <div className='container flex flex-col gap-6 md:flex-row md:gap-4'>
      <div className='relative flex-[2] min-w-0'>
        <h2 className='text-[24px] font-black italic text-yellow-400 uppercase mb-2'>
          NFT Drops Calendar
        </h2>
        <div className='absolute top-0 right-0 flex gap-2 z-10 mt-[-10px]'>
          <button className='swiper-button-prev-custom w-9 h-9 bg-gray-700 rounded-md flex items-center justify-center text-gray-300 hover:bg-gray-600'>
            <FiChevronLeft size={18} />
          </button>
          <button className='swiper-button-next-custom w-9 h-9 bg-gray-700 rounded-md flex items-center justify-center text-gray-300 hover:bg-gray-600'>
            <FiChevronRight size={18} />
          </button>
        </div>

        <Swiper
          modules={[Navigation]}
          navigation={{
            nextEl: ".swiper-button-next-custom",
            prevEl: ".swiper-button-prev-custom",
          }}
          slidesPerView={1}
          className='rounded-lg overflow-hidden'>
          {nftDrops.map((item, index) => (
            <SwiperSlide key={index}>
              <img
                src={item.image}
                alt={item.name}
                className='w-full h-[260px] object-cover rounded-lg hover:scale-105 transition-transform duration-300'
              />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      <div className='grid grid-cols-2 gap-4 md:flex md:flex-[2] md:gap-4'>
        <div>
          <h2 className='text-[24px] font-black italic text-yellow-400 uppercase mb-2'>
            Hot NFT
          </h2>
          <div className='bg-gray-800 rounded-lg overflow-hidden'>
            <img
              src={hotNFT.image}
              alt={hotNFT.name}
              className='w-full h-[260px] object-cover hover:scale-105 transition-transform duration-300'
            />
          </div>
        </div>

        <div>
          <h2 className='text-[24px] font-black italic text-yellow-400 uppercase mb-2'>
            Promotion
          </h2>
          <div className='bg-gray-800 rounded-lg overflow-hidden'>
            <img
              src={promotion.image}
              alt={promotion.name}
              className='w-full h-[260px] object-cover hover:scale-105 transition-transform duration-300'
            />
          </div>
        </div>
      </div>
    </div>
  );
}
