export default function Rates() {
  return (
    <section className="max-w-[1728px] mx-auto px-6 sm:px-12 md:px-16 lg:px-[100px] py-6 sm:py-[40px]">
      <div className="w-full bg-[#F4FAF5] dark:bg-[#0B0B0B] border border-zinc-200 dark:border-[#646464] rounded-[29px] py-10 lg:py-[82px] px-6 lg:px-[60px] flex flex-col lg:flex-row items-center justify-around gap-10 lg:gap-0 relative overflow-hidden transition-colors duration-300">
        
        {/* Hissə 1: 90% */}
        <div className="flex flex-col items-center text-center max-w-[280px]">
          <span className="font-sans font-black text-[60px] sm:text-[75px] lg:text-[85px] leading-[85%] tracking-[-0.04em] text-[#3B944A] dark:text-[#97FFA3] uppercase select-none transition-colors duration-300">
            90%
          </span>
          <p className="mt-[15px] font-sans font-bold text-[16px] lg:text-[20px] leading-[120%] tracking-tight text-zinc-800 dark:text-white uppercase transition-colors duration-300">
            Job Success <br /> Score on Upwork
          </p>
        </div>

        {/* Bölücü Ulduz 1 */}
        <div className="text-[#3B944A] dark:text-[#97FFA3] opacity-80 select-none hidden lg:block transition-colors duration-300">
          <svg width="46" height="46" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <line x1="12" y1="2" x2="12" y2="22" /><line x1="2" y1="12" x2="22" y2="12" /><line x1="4.93" y1="4.93" x2="19.07" y2="19.07" /><line x1="4.93" y1="19.07" x2="19.07" y2="4.93" /><line x1="18.36" y1="5.64" x2="5.64" y2="18.36" /><line x1="5.64" y1="5.64" x2="18.36" y2="18.36" />
          </svg>
        </div>

        {/* Hissə 2: >25.000 */}
        <div className="flex flex-col items-center text-center max-w-[320px]">
          <span className="font-sans font-black text-[60px] sm:text-[75px] lg:text-[85px] leading-[85%] tracking-[-0.04em] text-[#3B944A] dark:text-[#97FFA3] uppercase select-none transition-colors duration-300">
            &gt;25.000
          </span>
          <p className="mt-[15px] font-sans font-bold text-[16px] lg:text-[20px] leading-[120%] tracking-tight text-zinc-800 dark:text-white uppercase transition-colors duration-300">
            Duplicates on Figma <br /> Community
          </p>
        </div>

        {/* Bölücü Ulduz 2 */}
        <div className="text-[#3B944A] dark:text-[#97FFA3] opacity-80 select-none hidden lg:block transition-colors duration-300">
          <svg width="46" height="46" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <line x1="12" y1="2" x2="12" y2="22" /><line x1="2" y1="12" x2="22" y2="12" /><line x1="4.93" y1="4.93" x2="19.07" y2="19.07" /><line x1="4.93" y1="19.07" x2="19.07" y2="4.93" /><line x1="18.36" y1="5.64" x2="5.64" y2="18.36" /><line x1="5.64" y1="5.64" x2="18.36" y2="18.36" />
          </svg>
        </div>

        {/* Hissə 3: >2K */}
        <div className="flex flex-col items-center text-center max-w-[280px]">
          <span className="font-sans font-black text-[60px] sm:text-[75px] lg:text-[85px] leading-[85%] tracking-[-0.04em] text-[#3B944A] dark:text-[#97FFA3] uppercase select-none transition-colors duration-300">
            &gt;2K
          </span>
          <p className="mt-[15px] font-sans font-bold text-[16px] lg:text-[20px] leading-[120%] tracking-tight text-zinc-800 dark:text-white uppercase transition-colors duration-300">
            In Finished <br /> Works
          </p>
        </div>
      </div>
    </section>
  );
}