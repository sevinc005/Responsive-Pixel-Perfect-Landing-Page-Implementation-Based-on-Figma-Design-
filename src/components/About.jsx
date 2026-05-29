import aboutImg1 from "../assets/about-1.jpg";
import aboutImg2 from "../assets/about-2.jpg";
import aboutImg3 from "../assets/about-3.jpg";

export default function About() {
  return (
    <section id="about" className="max-w-[1728px] mx-auto px-6 sm:px-12 md:px-16 lg:px-[100px] pt-[60px] sm:pt-[80px] pb-[60px] sm:pb-[100px]">
      
      {/* Başlıq və Ziqzaq İkonu */}
      <div className="flex items-center gap-4 mb-[40px] sm:mb-[60px]">
        <h2 className="font-sans font-black text-[40px] sm:text-[56px] tracking-tight text-black dark:text-white uppercase select-none">
          About Me
        </h2>
        <svg width="102" height="16" viewBox="0 0 102 16" fill="none" className="text-black dark:text-white stroke-current" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <path d="M2 14L18 2L34 14L50 2L66 14L82 2L98 14" />
        </svg>
      </div>

      {/* Şahmat Düzeni Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 w-full max-w-[1100px] mx-auto border border-zinc-200 dark:border-zinc-800">
        
        {/* --- SƏTİR 1 --- */}
        <div className="p-8 sm:p-12 flex flex-col justify-center bg-white dark:bg-[#0B0B0B] border-b border-zinc-200 dark:border-zinc-800 md:border-r">
          <p className="font-sans text-[16px] sm:text-[18px] leading-[150%] text-zinc-900 dark:text-zinc-100 font-medium">
            I am a <span className="text-[#FF6B35] font-bold">Product Designer</span> and Frontend Developer, I fully understand the process of design and development of a digital product, my job is to make a product usable and visually appealing, through the <span className="text-[#FF6B35] font-bold">Design Thinking</span> methodology I manage to create products that are endearing to users.
          </p>
        </div>
        <div className="h-[300px] sm:h-[350px] bg-zinc-100 dark:bg-zinc-900 border-b border-zinc-200 dark:border-zinc-800 relative overflow-hidden group">
          <img 
            src={aboutImg1} 
            alt="About section 1" 
            className="w-full h-full object-cover grayscale contrast-[1.1] transition-all duration-300 group-hover:grayscale-0" 
          />
        </div>

        {/* --- SƏTİR 2 --- */}
        <div className="h-[300px] sm:h-[350px] bg-zinc-100 dark:bg-zinc-900 border-b border-zinc-200 dark:border-zinc-800 md:border-r order-4 md:order-3 relative overflow-hidden group">
          <img 
            src={aboutImg2} 
            alt="Work process" 
            className="w-full h-full object-cover grayscale contrast-[1.1] transition-all duration-300 group-hover:grayscale-0" 
          />
        </div>
        <div className="p-8 sm:p-12 flex flex-col justify-center bg-white dark:bg-[#0B0B0B] border-b border-zinc-200 dark:border-zinc-800 order-3 md:order-4">
          <p className="font-sans text-[16px] sm:text-[18px] leading-[150%] text-zinc-900 dark:text-zinc-100 font-medium">
            I am passionate about <span className="text-[#FA709A] dark:text-[#EF48F6] font-bold">never stop learning</span>, I am constantly training and learning about new and changing <span className="text-[#2EC4B6] font-bold">technology</span> trends that way I bring an updated opinion of the Tech industry.
          </p>
        </div>

        {/* --- SƏTİR 3 --- */}
        <div className="p-8 sm:p-12 flex flex-col justify-center bg-white dark:bg-[#0B0B0B] border-b md:border-b-0 border-zinc-200 dark:border-zinc-800 md:border-r order-5">
          <p className="font-sans text-[16px] sm:text-[18px] leading-[150%] text-zinc-900 dark:text-zinc-100 font-medium">
            My full name is <span className="text-[#7F56D9] dark:text-[#D6BBFB] font-bold">Cristian David Muñoz Camayo</span> and more than what I said before I am a dreamer, I am proudly <span className="inline-flex"><span className="text-yellow-500">Col</span><span className="text-blue-500">omb</span><span className="text-red-500">ian</span></span> and in me you will find a human being with the desire to do his best to help others.
          </p>
        </div>
        <div className="h-[300px] sm:h-[350px] bg-zinc-100 dark:bg-zinc-900 relative overflow-hidden order-6 group">
          <img 
            src={aboutImg3} 
            alt="Cristian David" 
            className="w-full h-full object-cover grayscale contrast-[1.1] transition-all duration-300 group-hover:grayscale-0" 
          />
        </div>

      </div>
    </section>
  );
}