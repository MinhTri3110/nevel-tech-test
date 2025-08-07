const menuItems = [
  { image: "/images/cashback.png", label: "Free to Earn" },
  { image: "/images/race.png", label: "Ranking" },
  { image: "/images/video.png", label: "Video-NFT" },
  { image: "/images/racing.png", label: "How to Buy" },
  { image: "/images/new.png", label: "New NFTs" },
  { image: "/images/roadmaps.png", label: "Roadmaps" },
];

export default function IconMenu() {
  return (
    <div className='bg-[#1F2023] px-4 py-6'>
      <div className='flex overflow-hidden container scrollbar-hide px-2 space-x-6 justify-between'>
        {menuItems.map((item, idx) => (
          <div
            key={idx}
            className='flex flex-col items-center text-xs md:text-sm min-w-[80px] cursor-pointer hover:scale-105 transition-transform'>
            <img
              src={item.image}
              alt={item.label}
              className='w-12 h-12 object-contain mb-2'
            />
            <span className='text-white text-center uppercase whitespace-nowrap'>
              {item.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
