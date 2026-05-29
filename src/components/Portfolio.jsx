
const projectsData = [
  { id: 1, title: "Mi portal U", tags: ["UX Design", "University", "JavaScript"], linkText: "Figma Community" },
  { id: 2, title: "Mi portal U", tags: ["UX Design", "University", "JavaScript"], linkText: "Figma Community" },
  { id: 3, title: "Mi portal U", tags: ["UX Design", "University", "JavaScript"], linkText: "Figma Community" },
  { id: 4, title: "Mi portal U", tags: ["UX Design", "University", "JavaScript"], linkText: "Figma Community" },
  { id: 5, title: "Mi portal U", tags: ["UX Design", "University", "JavaScript"], linkText: "Figma Community" },
  { id: 6, title: "Mi portal U", tags: ["UX Design", "University", "JavaScript"], linkText: "Figma Community" },
  { id: 7, title: "Mi portal U", tags: ["UX Design", "University", "JavaScript"], linkText: "Figma Community" },
  { id: 8, title: "Mi portal U", tags: ["UX Design", "University", "JavaScript"], linkText: "Figma Community" }
];

export default function Portfolio() {
  return (
    <section 
      id="portfolio" 
      className="max-w-[1728px] mx-auto px-6 sm:px-12 md:px-16 lg:px-[100px] py-[60px] sm:py-[80px]"
    >
      
      <h2 className="font-sans font-black text-[40px] sm:text-[56px] tracking-tight text-black dark:text-white uppercase mb-[30px] sm:mb-[40px] text-left select-none">
        Portfolio
      </h2>

      {/* Grid Konteyner: Figma-dakı Gap 23px qorunur. Ekran ölçüsünə görə 1, 2, 3 və ya 4 sütun olur */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-[23px] justify-items-center">
        {projectsData.map((project) => {
          return (
            <div 
              key={project.id}
              className="w-full max-w-[360px] h-[419px] bg-white dark:bg-[#0B0B0B] border border-black dark:border-[#646464] rounded-[10px] p-[30px] flex flex-col justify-between transition-all duration-300 hover:shadow-md group"
            >
              
              {/* Şəkil Qutusu */}
              <div className="w-full h-[180px] rounded-[8px] bg-gradient-to-tr from-[#4158D0] via-[#C850C0] to-[#FFCC70] relative overflow-hidden transform group-hover:scale-[1.02] transition-transform duration-500">
                <div className="absolute inset-0 bg-white/10 backdrop-blur-[1px]"></div>
                <div className="absolute -top-10 -left-10 w-32 h-32 bg-red-500/30 rounded-full blur-2xl"></div>
                <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-cyan-400/30 rounded-full blur-2xl"></div>
              </div>

              {/* Mətn və Teqlər Sahəsi */}
              <div className="flex flex-col gap-[12px] mt-[15px]">
                <h3 className="font-sans font-bold text-[28px] leading-[110%] text-zinc-900 dark:text-white text-left">
                  {project.title}
                </h3>

                {/* Bənövşəyi Teqlər bloku */}
                <div className="flex flex-wrap gap-[6px]">
                  {project.tags.map((tag, i) => (
                    <span 
                      key={i} 
                      className="px-[12px] py-[4px] text-[12px] font-medium font-sans rounded-full bg-[#EFE9FF] dark:bg-purple-950/40 text-[#7F56D9] dark:text-[#D6BBFB]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Figma: Aşağıdakı Tünd Düymə */}
              <button className="w-full py-[12px] bg-[#1E1E1E] dark:bg-zinc-100 text-white dark:text-black font-sans font-semibold text-[14px] rounded-[6px] uppercase tracking-wide transition-colors group-hover:bg-black dark:group-hover:bg-white mt-auto">
                {project.linkText}
              </button>

            </div>
          );
        })}
      </div>

    </section>
  );
}