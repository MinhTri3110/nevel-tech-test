import Link from "next/link";

export default function Footer() {
  return (
    <footer className='border-t border-[#383A42] py-10 text-gray-200 text-sm'>
      <div className='container px-4 grid grid-cols-2 md:grid-cols-4 gap-8'>
        <div>
          <h4 className='text-white font-black italic mb-3'>ABOUT US</h4>
          <ul className='space-y-2'>
            <li>
              <Link href='/default'>Careers </Link>
            </li>
            <li>
              <Link href='/default'>Company Details </Link>
            </li>
            <li>
              <Link href='/default'>Terms & Conditions </Link>
            </li>
            <li>
              <Link href='/default'>Help center </Link>
            </li>
            <li>
              <Link href='/default'>Privacy Policy </Link>
            </li>
            <li>
              <Link href='/default'>Affiliate </Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className='text-white font-black italic mb-3'>PRODUCTS</h4>
          <ul className='space-y-2'>
            <li>
              <Link href='/default'>NFT Marketplace</Link>
            </li>
            <li>
              <Link href='/default'>Slingshot</Link>
            </li>
            <li>
              <Link href='/default'>Swaps</Link>
            </li>
            <li>
              <Link href='/default'>NFT Launchpad</Link>
            </li>
            <li>
              <Link href='/default'>Runes Platform</Link>
            </li>
            <li>
              <Link href='/default'>Creator Dashboard</Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className='text-white font-black italic mb-3'>RESOURCES</h4>
          <ul className='space-y-2'>
            <li>
              <Link href='/default'>Support</Link>
            </li>
            <li>
              <Link href='/default'>API</Link>
            </li>
            <li>
              <Link href='/default'>Feature Requests</Link>
            </li>
            <li>
              <Link href='/default'>Trust & Safety</Link>
            </li>
            <li>
              <Link href='/default'>Sitemap</Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className='text-white font-black italic mb-3'>CONTACT US</h4>
          <ul className='space-y-2'>
            <li>
              <Link href='mailto:suppo@tech.email'>suppo@tech.email</Link>
            </li>
            <li>
              <Link href='mailto:affiliate@tech.com'>affiliate@tech.com</Link>
            </li>
          </ul>
          <Link href='/default'>
            <button className='mt-6'>
              <img
                src='/images/button-download-app.png'
                alt='Install App'
                className='w-[152px] h-[44px] object-cover'
              />
            </button>
          </Link>
        </div>
      </div>
    </footer>
  );
}
