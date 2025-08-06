"use client";
import Link from "next/link";
import { useState } from "react";
import { FiMenu, FiX } from "react-icons/fi";

const navItems = [
  { label: "HOME", href: "/" },
  { label: "ITEMS1", href: "/items1" },
  { label: "ITEMS2", href: "/items2" },
  { label: "ITEMS3", href: "/items3" },
  { label: "ITEMS4", href: "/items4" },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className='bg-black sticky top-0 z-50 shadow-md'>
      <div className='container flex items-center justify-between p-4'>
        <div className='flex items-center gap-6'>
          <button
            className='md:hidden flex justify-center items-center w-10 h-10'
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

          <img
            src='/images/logo.png'
            alt='Logo'
            className='w-[72px] h-[40px]'
          />
        </div>

        <nav className='hidden md:block bg-black'>
          <ul className='flex justify-center space-x-6'>
            {navItems.map((item) => {
              const isActive = item.href === "/";
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={`px-4 py-2 rounded-full font-bold uppercase transition-colors ${
                      isActive
                        ? "bg-gray-700 text-yellow-400"
                        : "text-gray-300 hover:text-white"
                    }`}>
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className='hidden md:flex gap-3'>
          <button className='bg-yellow-400 text-black font-extrabold uppercase px-6 py-2 rounded-full hover:opacity-90 transition'>
            Sign Up
          </button>
          <button className='bg-black border-2 border-yellow-400 text-gray-300 font-extrabold italic uppercase px-6 py-2 rounded-full hover:text-white transition'>
            Log In
          </button>
        </div>

        <div className='flex md:hidden gap-3'>
          <button className='bg-yellow-400 text-black font-extrabold uppercase px-4 py-2 rounded-full hover:opacity-90 transition'>
            Sign Up
          </button>
          <button className='bg-black border-2 border-yellow-400 text-gray-300 font-extrabold italic uppercase px-4 py-2 rounded-full hover:text-white transition'>
            Log In
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className='bg-gray-900 md:hidden flex flex-col items-center p-6 space-y-6'>
          {navItems.map((item) => {
            const isActive = item.href === "/";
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
