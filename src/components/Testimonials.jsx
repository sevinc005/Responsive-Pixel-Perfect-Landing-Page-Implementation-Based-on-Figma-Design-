export default function Testimonials() {
  return (
    <section className="max-w-[1728px] mx-auto px-6 sm:px-12 md:px-16 lg:px-[100px] py-[60px] sm:py-[80px]">
      
      {/* Əsas Konteyner */}
      <div className="w-full min-h-[500px] lg:h-[600px] rounded-[32px] relative overflow-hidden flex flex-col items-center justify-center p-6 sm:p-12 lg:p-[80px] text-center transition-all duration-300 border border-zinc-200/50 dark:border-zinc-800/30 bg-white dark:bg-[#0B0B0B]">
        
        <div className="absolute inset-0 bg-[#E2ECF6] dark:hidden z-0">
          {/* Ortadakı böyük narıncı/sarı duman */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-gradient-to-r from-[#FF7A00] to-[#FFB800] opacity-70 blur-[100px]"></div>
          {/* Sol tərəfdəki zəif mavi keçid */}
          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_20%_30%,#B9D4EC,transparent_50%)]"></div>
          {/* Sağ tərəfdəki çəhrayımtıl parıltı */}
          <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-[#FF007A] opacity-20 blur-[120px]"></div>
        </div>

        {/*  (Dizayndakı sol tərəf) */}
        <div className="absolute inset-0 hidden dark:block bg-[#0B0B0B] z-0">
          {/* Sol alt tərəfdəki tünd qırmızı/narıncı alov effekti */}
          <div className="absolute -bottom-10 -left-10 w-[600px] h-[500px] bg-[radial-gradient(circle_at_center,#FF3300_0%,#FF6B35_40%,transparent_70%)] opacity-45 blur-[90px]"></div>
          {/* Sağ yuxarı tərəfdəki bənövşəyi/çəhrayı #EF48F6 parıltısı */}
          <div className="absolute -top-20 -right-10 w-[700px] h-[600px] bg-[radial-gradient(circle_at_center,#EF48F6_0%,#7A00FF_50%,transparent_70%)] opacity-40 blur-[100px]"></div>
          {/* Ortada rəngləri bir-birinə bağlayan narıncı duman */}
          <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[400px] h-[400px] bg-[#FF7A00] opacity-25 blur-[120px]"></div>
        </div>

        {/* Rəng keçidlərini Figma-dakı kimi yumşaltmaq üçün hamarlaşdırıcı qat */}
        <div className="absolute inset-0 backdrop-blur-[15px] pointer-events-none z-0 opacity-90"></div>

        <div className="relative z-10 max-w-[1094px] flex flex-col items-center gap-6 sm:gap-[40px]">
          
          {/* Müəllif Adı */}
          <h3 className="font-sans font-bold text-[24px] sm:text-[32px] text-white tracking-tight drop-shadow-sm select-none">
            Kaleb Lechtenberg
          </h3>

          {/* Figma Parametrləri: Font: Poppins, Bold, Italic, Size: 48px */}
          <p className="font-sans italic font-bold text-[22px] sm:text-[36px] lg:text-[48px] leading-[115%] lg:leading-[105%] tracking-[-0.05em] text-white drop-shadow-md">
            "Working with this freelancer has been great. His attention to detail is unparalleled and finished all work ahead of schedule. Will gladly send more work and I do not hesitate to recommend him to you on your project also."
          </p>

          {/* Figma: Aşağıdakı Ağ Qalxan İkonu */}
          <div className="text-white opacity-100 mt-2 drop-shadow-sm">
            <svg width="40" height="46" viewBox="0 0 24 28" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-8 h-9 sm:w-[40px] sm:h-[46px]">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
            </svg>
          </div>

        </div>
      </div>

    </section>
  );
}