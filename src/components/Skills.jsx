const skillsData = [
  { id: 1, p: 97, title: "UX Design", desc: "UI design is the process of designing the visual and interactive elements of a user interface, such as buttons, icons, and layout, to create an intuitive and pleasing experience for users." },
  { id: 2, p: 97, title: "UI Design", desc: "UI design is the process of designing the visual and interactive elements of a user interface, such as buttons, icons, and layout, to create an intuitive and pleasing experience for users." },
  { id: 3, p: 97, title: "Information Architecture", desc: "Information architecture is the design of the structure and organization of content on a website or digital product to make it easy for users to navigate and understand." },
  { id: 4, p: 97, title: "Figma", desc: "Figma is a cloud-based design tool that allows teams to collaborate on the design process in real time. It offers a range of features for designing, prototyping, and sharing user interfaces." }
];

export default function Skills() {
  const r = 75, circumference = 2 * Math.PI * r; // Dairə ölçüləri

  return (
    <section id="skills" className="max-w-[1728px] mx-auto px-6 sm:px-12 md:px-16 lg:px-[100px] py-[60px] sm:py-[80px]">
      <h2 className="font-sans font-black text-[40px] sm:text-[56px] tracking-tight text-black dark:text-white uppercase mb-[40px] select-none">
        Skills
      </h2>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-[23px]">
        {skillsData.map(({ id, p, title, desc }) => (
          <div key={id} className="w-full bg-white dark:bg-[#0B0B0B] border border-black dark:border-[#646464] rounded-[10px] p-6 sm:p-[40px] flex flex-col sm:flex-row items-center gap-6 sm:gap-[40px] transition-all duration-300 hover:shadow-md">
            
            {/* Dairəvi Progress */}
            <div className="w-[180px] h-[180px] sm:w-[220px] sm:h-[220px] flex-shrink-0 relative flex items-center justify-center select-none">
              <svg className="w-full h-full transform -rotate-[220deg]" viewBox="0 0 200 200">
                <defs>
                  <linearGradient id={`grad-${id}`} x1="0%" y1="100%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#FA709A" /><stop offset="100%" stopColor="#FEE140" />
                  </linearGradient>
                </defs>
                <circle cx="100" cy="100" r={r} className="stroke-zinc-100 dark:stroke-zinc-900/50" strokeWidth="18" fill="transparent" strokeDasharray={circumference} strokeDashoffset={circumference * 0.15} strokeLinecap="round" />
                <circle cx="100" cy="100" r={r} stroke={`url(#grad-${id})`} strokeWidth="18" fill="transparent" strokeDasharray={circumference} strokeDashoffset={circumference - (p / 100) * circumference * 0.85} strokeLinecap="round" className="transition-all duration-1000 ease-out" />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="font-sans font-black text-[36px] sm:text-[44px] text-zinc-900 dark:text-white tracking-tighter">{p}%</span>
              </div>
            </div>

            {/* Mətnlər */}
            <div className="flex flex-col gap-2 sm:gap-[12px] text-center sm:text-left">
              <h3 className="font-sans font-bold text-[28px] sm:text-[32px] leading-[110%] text-zinc-900 dark:text-white tracking-tight">{title}</h3>
              <p className="font-sans font-normal text-[15px] sm:text-[16px] leading-[140%] text-zinc-600 dark:text-zinc-400">{desc}</p>
            </div>

          </div>
        ))}
      </div>
    </section>
  );
}