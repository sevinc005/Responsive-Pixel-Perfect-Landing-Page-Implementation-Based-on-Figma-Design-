import sculpturesImg from "../assets/Escultures.png";

export default function Footer() {
  return (
    // Figma-dakı kimi tünd alt fon (Qaranlıq rejimdə də eyni qalır)
    <footer className="w-full bg-[#1A1A1A] text-white pt-[100px] pb-8 relative overflow-visible">
      <div className="max-w-[1728px] mx-auto px-6 sm:px-12 md:px-16 lg:px-[100px]">
        
        <div className="w-full max-w-[1100px] mx-auto bg-[#9B70F3] rounded-[14px] p-6 sm:p-8 sm:pl-[240px] flex flex-col sm:flex-row items-center justify-between gap-6 relative overflow-visible shadow-xl transform -translate-y-[140px] mb-[-80px]">
          
          {/* Figma: Sol tərəfdə kənardan YUXARIYA DAŞAN real Escultures şəkli */}
          <div className="absolute left-6 bottom-0 w-[180px] sm:w-[210px] h-auto z-20 pointer-events-none transform translate-y-[1px]">
            <img 
              src={sculpturesImg} 
              alt="Figma Sculpture" 
              className="w-full h-auto object-contain block origin-bottom"
            />
          </div>

          {/* Banner Mətni */}
          <div className="text-center sm:text-left z-10 w-full pl-0 mt-[200px] sm:mt-0">
            <h4 className="font-sans font-bold text-white text-[18px] sm:text-[22px]">
              Thanks for visit my website
            </h4>
            <p className="font-sans text-purple-100 text-[13px] sm:text-[15px] mt-1 max-w-[600px] opacity-90">
              If you have any questions you can write me to any of my social networks, I am sure I will answer you.
            </p>
          </div>
          
          {/* Sağ küncdəki Figma SVG dalğaları */}
          <div className="absolute right-0 bottom-0 opacity-20 pointer-events-none z-0">
            <svg width="150" height="100" viewBox="0 0 150 100" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M0 50C30 20 60 80 90 50C120 20 150 80 180 50" stroke="white" strokeWidth="4" fill="none"/>
              <path d="M0 70C30 40 60 100 90 70C120 40 150 100 180 70" stroke="white" strokeWidth="4" fill="none"/>
            </svg>
          </div>

        </div>
        <div className="w-full max-w-[1100px] mx-auto pt-8 border-t border-zinc-700/50 flex flex-col sm:flex-row items-center justify-between gap-4">
          
          {/* Sol tərəf: Logo */}
          <div className="flex items-center gap-2 font-sans font-black text-[24px] text-white select-none">
            <span className="text-[#9B70F3]">❖</span> tian
          </div>

          {/* Sağ tərəf: Mini Menyu Linkləri */}
          <div className="flex items-center gap-6 text-[14px] font-sans font-medium text-zinc-400">
            <a href="#home" className="hover:text-white transition-colors">Home</a>
            <a href="#portfolio" className="hover:text-white transition-colors">Portfolio</a>
            <a href="#skills" className="hover:text-white transition-colors">Skills</a>
            <a href="#about" className="hover:text-white transition-colors">About Me</a>
          </div>

        </div>

      </div>
    </footer>
  );
}