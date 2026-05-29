import esculturesImg from "../assets/Escultures.png"; 
import LogoIcon from "./LogoIcon";
import Rates from "./Rates"; 

export default function Hero() {
  return (
    <>
      <section 
        id="home" 
        className="max-w-[1728px] mx-auto px-6 sm:px-12 md:px-16 lg:px-[100px] pt-[120px] sm:pt-[150px] lg:pt-[180px] pb-[60px] sm:pb-[100px] grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-[60px] items-center relative overflow-hidden lg:overflow-visible"
      >
        {/* Background Logo Pattern Backdrop */}
        <div className="absolute top-[-10%] left-[-15%] sm:top-[-20%] sm:left-[-22%] w-[500px] h-[500px] sm:w-[950px] sm:h-[950px] opacity-[0.06] dark:opacity-[0.03] pointer-events-none select-none z-0 rotate-[-12deg] [&_svg]:w-full [&_svg]:h-full [&_path]:fill-zinc-900 dark:[&_path]:fill-zinc-100">
          <LogoIcon />
        </div>

        {/* Sol Tərəf: Mətnlər və Düymələr Konteyneri */}
        <div className="flex flex-col items-center lg:items-start space-y-6 sm:space-y-[40px] w-full max-w-[660px] relative z-10 text-center lg:text-left order-2 lg:order-1">
          <div className="w-full flex flex-col gap-[5px]">
            {/* PRODUCT DESIGNER + ULDUZ BLOKU */}
            <h1 className="select-none m-0 p-0 font-sans font-black text-[50px] sm:text-[80px] lg:text-[100px] leading-[90%] lg:leading-[85%] tracking-[-0.04em] text-black dark:text-white uppercase block">
              <span>Product</span> <br />
              <span className="flex items-center justify-center lg:justify-start gap-4 sm:gap-6 -mt-[2px] sm:-mt-[5px]">
                <span>Designer</span>
                <svg 
                  viewBox="0 0 160 160" 
                  fill="none" 
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-10 h-10 sm:w-[75px] sm:h-[75px] text-black dark:text-white inline-block animate-pulse duration-4000"
                >
                  <path 
                    fillRule="evenodd" 
                    clipRule="evenodd" 
                    d="M80 160C79.84 115.872 44.0844 80.1483 0 80.1483C44.1828 80.1483 80 44.2642 80 0C80.1593 44.1284 115.916 79.8517 160 79.8517C115.817 79.8517 80 115.736 80 160Z" 
                    fill="currentColor" 
                  />
                </svg>
              </span>
            </h1>
            
            {/* CRISTIAN MUÑOZ */}
            <h2 className="m-0 p-0 font-sans font-bold text-[40px] sm:text-[60px] lg:text-[76px] leading-[95%] lg:leading-[90%] tracking-[-0.06em] uppercase bg-gradient-to-r from-[#FA709A] to-[#FEE140] bg-clip-text text-transparent block w-full">
              Cristian Muñoz
            </h2>
          </div>

          {/* Sosial Şəbəkə İkonları bloku */}
          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 bg-transparent py-1 text-zinc-800 dark:text-zinc-200">
            {/* İkon Linkləri */}
            <a href="#" className="w-11 h-11 rounded-[10px] bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 flex items-center justify-center hover:text-black dark:hover:text-white hover:border-zinc-400 dark:hover:border-zinc-600 shadow-sm transition-all"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg></a>
            <a href="#" className="w-11 h-11 rounded-[10px] bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 flex items-center justify-center hover:text-black dark:hover:text-white hover:border-zinc-400 dark:hover:border-zinc-600 shadow-sm transition-all"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 5.5A3.5 3.5 0 0 1 8.5 2H12v7H8.5A3.5 3.5 0 0 1 5 5.5z"/><path d="M12 2h3.5A3.5 3.5 0 0 1 19 5.5a3.5 3.5 0 0 1-3.5 3.5H12V2z"/><path d="M12 9h3.5a3.5 3.5 0 0 1 3.5 3.5 3.5 3.5 0 0 1-3.5 3.5H12V9z"/><path d="M5 12.5A3.5 3.5 0 0 1 8.5 9H12v7H8.5A3.5 3.5 0 0 1 5 12.5z"/><path d="M5 19.5A3.5 3.5 0 0 1 8.5 16H12v3.5a3.5 3.5 0 0 1-3.5 3.5A3.5 3.5 0 0 1 5 19.5z"/></svg></a>
            <a href="#" className="w-11 h-11 rounded-[10px] bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 flex items-center justify-center hover:text-black dark:hover:text-white hover:border-zinc-400 dark:hover:border-zinc-600 shadow-sm transition-all"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg></a>
            <a href="#" className="w-11 h-11 rounded-[10px] bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 flex items-center justify-center hover:text-black dark:hover:text-white hover:border-zinc-400 dark:hover:border-zinc-600 shadow-sm transition-all"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/></svg></a>
            <a href="#" className="w-11 h-11 rounded-[10px] bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 flex items-center justify-center hover:text-black dark:hover:text-white hover:border-zinc-400 dark:hover:border-zinc-600 shadow-sm transition-all"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="22" x2="11" y1="2" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg></a>
            <a href="#" className="w-11 h-11 rounded-[10px] bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 flex items-center justify-center hover:text-black dark:hover:text-white hover:border-zinc-400 dark:hover:border-zinc-600 shadow-sm transition-all"><svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M13.54 12a6.8 6.8 0 11-13.54 0 6.8 6.8 0 0113.54 0zM20.96 12c0 3.54-1.51 6.42-3.38 6.42-1.87 0-3.39-2.88-3.39-6.42s1.52-6.42 3.39-6.42 3.38 2.88 3.38 6.42M24 12c0 3.17-.53 5.75-1.19 5.75-.66 0-1.19-2.58-1.19-5.75s.53-5.75 1.19-5.75c.66 0 1.19 2.58 1.19 5.75z"/></svg></a>
          </div>

          {/* CV Yükləmə Düyməsi */}
          <a 
            href="#download" 
            className="w-full flex items-center justify-center gap-3 py-4 bg-[#232323] dark:bg-zinc-100 text-white dark:text-black rounded-[8px] hover:opacity-95 transition-all font-sans font-medium text-base shadow-sm group tracking-wide uppercase"
          >
            <span>Download Curriculum Vitae</span>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5 group-hover:translate-y-0.5 transition-transform"><circle cx="12" cy="12" r="10"/><path d="M12 8v8"/><path d="m8 12 4 4 4-4"/></svg>
          </a>
        </div>

        {/* Sağ Tərəf: Kollaj Şəkli */}
        <div className="w-full flex justify-center items-center relative group z-10 order-1 lg:order-2">
          <img 
            src={esculturesImg} 
            alt="Cristian Muñoz Creative Collage" 
            className="w-full max-w-[340px] sm:max-w-[450px] lg:max-w-[550px] object-contain select-none drop-shadow-2xl transform group-hover:scale-[1.02] transition-transform duration-500"
          />
        </div>
      </section>

      <Rates />
    </>
  );
}