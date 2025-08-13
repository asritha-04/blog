import React from 'react';
import { assets } from '../assets/assets';
import { useAppContext } from '../context/AppContext';

const Header = () => {
  const { input, setInput } = useAppContext();

  const handleSubmit = (e) => {
    e.preventDefault(); // prevent page refresh
  };

  const handleClear = () => {
    setInput('');
  };

  return (
    <section className="bg-white">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-5 px-2 py-10 text-center lg:pt-25">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 rounded-full bg-amber-100/70 px-5 py-2 text-xs font-semibold text-amber-700 shadow-sm ring-1 ring-amber-200">
          <img src={assets.star_icon} alt="" className="h-4 w-4 animate-pulse" />
          <span className="tracking-wide">New · AI feature integrated</span>
        </div>

        {/* Headline */}
        <h1 className="font-serif text-5xl font-extrabold leading-tight tracking-tight text-gray-900 sm:text-6xl lg:text-7xl">
          Your Own Blogging <br className="hidden md:block" />Platform
        </h1>

        {/* Sub-headline */}
        <p className="max-w-2xl text-lg text-gray-600 sm:text-xl">
          Harness the power of artificial intelligence to automate tasks, gain
          insights, and stay ahead of the competition — all in one intuitive
          platform.
        </p>

        {/* Search form */}
        <form
          onSubmit={handleSubmit}
          className="mt-1 flex w-full max-w-lg flex-col items-stretch gap-4 sm:flex-row sm:gap-3"
        >
          <input
            type="text"
            placeholder="Search blog posts…"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="flex-1 rounded-full border border-gray-300 bg-white px-6 py-3 text-base text-gray-900 placeholder-gray-400 shadow-sm focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-500/40"
          />

          <button
            type="submit"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-amber-500 via-rose-500 to-fuchsia-500 px-6 py-3 text-base font-semibold text-white shadow-md transition hover:brightness-110 hover:shadow-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-500/70"
          >
            Search
          </button>

          {/* Clear search button */}
          {input && (
            <button
              type="button"
              onClick={handleClear}
              className="inline-flex items-center justify-center rounded-full border border-gray-300 bg-white px-6 py-3 text-sm font-semibold text-gray-700 shadow-sm hover:bg-gray-100 transition"
            >
              Clear
            </button>
          )}
        </form>
      </div>
    </section>
  );
};

export default Header;
