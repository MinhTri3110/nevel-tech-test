export default function Footer() {
  return (
    <footer className='border-t border-[#383A42] py-10 mt-10 text-gray-300 text-sm'>
      <div className='container px-4 grid grid-cols-2 md:grid-cols-4 gap-8'>
        <div>
          <h4 className='text-white font-black italic mb-3'>ABOUT US</h4>
          <ul className='space-y-2'>
            <li>Careers</li>
            <li>Company Details</li>
            <li>Terms & Conditions</li>
            <li>Help center</li>
            <li>Privacy Policy</li>
            <li>Affiliate</li>
          </ul>
        </div>

        <div>
          <h4 className='text-white font-black italic mb-3'>PRODUCTS</h4>
          <ul className='space-y-2'>
            <li>NFT Marketplace</li>
            <li>Slingshot</li>
            <li>Swaps</li>
            <li>NFT Launchpad</li>
            <li>Runes Platform</li>
            <li>Creator Dashboard</li>
          </ul>
        </div>

        <div>
          <h4 className='text-white font-black italic mb-3'>RESOURCES</h4>
          <ul className='space-y-2'>
            <li>Support</li>
            <li>API</li>
            <li>Feature Requests</li>
            <li>Trust & Safety</li>
            <li>Sitemap</li>
          </ul>
        </div>

        <div>
          <h4 className='text-white font-black italic mb-3'>CONTACT US</h4>
          <ul className='space-y-2'>
            <li>suppo@tech.email</li>
            <li>affiliate@tech.com</li>
          </ul>
          <button className='mt-6'>
            <img
              src='/images/button-download-app.png'
              alt='Install App'
              className='w-[152px] h-[44px] object-cover'
            />
          </button>
        </div>
      </div>
    </footer>
  );
}
