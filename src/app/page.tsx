import Hero from "@/components/Hero";
import IconMenu from "@/components/IconMenu";
import NFTCollections from "@/components/NFTCollections";
import NFTSection from "@/components/NFTSection";
import { nftCollections, nftDrops, hotNFT, promotion } from "@/lib/data";

export default function Home() {
  return (
    <>
      <Hero />
      <IconMenu />
      <div className='mx-auto px-4 space-y-20 py-20'>
        <NFTCollections title='NEW NFT COLLECTIONS' items={nftCollections} />
        <NFTSection />
      </div>
    </>
  );
}
