"use client";
import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";
import { FiX } from "react-icons/fi";

const navItems = [
  { label: "HOME", href: "/" },
  { label: "ITEMS1", href: "/items1" },
  { label: "ITEMS2", href: "/items2" },
  { label: "ITEMS3", href: "/items3" },
  { label: "ITEMS4", href: "/items4" },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className='bg-black sticky top-0 z-50 shadow-md'>
      <div className='container flex items-center justify-between p-4'>
        <div className='flex items-center gap-8'>
          <div className='flex items-center'>
            <button
              className='md:hidden flex justify-center items-center w-10 h-10 mr-2'
              onClick={() => setMenuOpen(!menuOpen)}>
              {menuOpen ? (
                <FiX className='text-gray-400 text-3xl' />
              ) : (
                <div className='flex flex-col gap-[6px]'>
                  <span className='block w-6 h-[3px] bg-gray-400 rounded'></span>
                  <span className='block w-6 h-[3px] bg-gray-400 rounded'></span>
                  <span className='block w-4 h-[3px] bg-gray-400 rounded'></span>
                </div>
              )}
            </button>
            <Link href='/'>
              <img
                src='/images/logo.png'
                alt='Logo'
                className='w-[72px] h-[40px]'
              />
            </Link>
          </div>

          <nav className='hidden md:block bg-black'>
            <ul className='flex justify-center'>
              {navItems.map((item) => {
                const isActive = pathname === item.href;
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className={`px-5 py-3 rounded-full font-medium uppercase transition-colors ${
                        isActive
                          ? "bg-gray-700 text-yellow-400"
                          : "text-gray-200 hover:text-white"
                      }`}>
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>

        <div className='hidden md:flex gap-3'>
          <Link href='/sign-up'>
            <button className='cursor-pointer bg-yellow-400 text-black font-extrabold uppercase px-6 py-2 rounded-full hover:opacity-90 transition'>
              Sign Up
            </button>
          </Link>
          <Link href='/login'>
            <button className='cursor-pointer bg-black border-2 border-yellow-400 text-gray-300 font-extrabold italic uppercase px-6 py-2 rounded-full hover:text-white transition'>
              Log In
            </button>
          </Link>
        </div>

        <div className='flex md:hidden gap-3'>
          <Link href='/sign-up'>
            <button className='cursor-pointer bg-yellow-400 text-black font-extrabold uppercase px-4 py-2 rounded-full hover:opacity-90 transition'>
              Sign Up
            </button>
          </Link>
          <Link href='/login'>
            <button className='cursor-pointer bg-black border-2 border-yellow-400 text-gray-300 font-extrabold italic uppercase px-4 py-2 rounded-full hover:text-white transition'>
              Log In
            </button>
          </Link>
        </div>
      </div>

      {menuOpen && (
        <div className='bg-gray-900 md:hidden flex flex-col items-center p-6 space-y-6'>
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`w-full text-center py-2 font-bold uppercase rounded-full transition ${
                  isActive
                    ? "bg-gray-700 text-yellow-400"
                    : "text-gray-300 hover:text-white"
                }`}
                onClick={() => setMenuOpen(false)}>
                {item.label}
              </Link>
            );
          })}
        </div>
      )}
    </header>
  );
}
