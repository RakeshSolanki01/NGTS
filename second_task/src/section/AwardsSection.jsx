const awards = [
  {
    date: "May 2023",
    title: "Recognized for excellence",
    icon: "🏆",
  },
  {
    date: "Dec 2022",
    title: "Top UI/UX design studio",
    icon: "🎖️",
  },
  {
    date: "Aug 2021",
    title: "Best in design & branding",
    icon: "🏆",
  },
  {
    date: "Aug 2021",
    title: "Excellence in web & app development",
    icon: "⭐",
  },
  {
    date: "May 2020",
    title: "Best digital creative agency of the year",
    icon: "🏆",
  },
  {
    date: "Dec 2019",
    title: "Client choice award for outstanding service",
    icon: "🎗️",
  },
];

export default function AwardsSection() {
  return (
    <section className="relative w-full py-20 md:py-28 overflow-hidden">
      {/* GREEN GRID BACKGROUND */}
      <div className="absolute inset-0 bg-[#C9FF7A]">
        <div
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage:
              "linear-gradient(#00000020 1px, transparent 1px), linear-gradient(90deg, #00000020 1px, transparent 1px)",
            backgroundSize: "40px 40px",
          }}
        />
      </div>

      {/* CONTENT */}
      <div className="relative max-w-7xl mx-auto px-6">
        {/* HEADER */}
        <div className="text-center mb-16">
          <span className="inline-flex items-center gap-2 px-4 py-2 border border-black/20 rounded-full text-sm bg-white/40 backdrop-blur">
            ● Our awards
          </span>

          <h2 className="text-4xl md:text-6xl font-medium mt-6">
            Our awards & achievements
          </h2>
        </div>

        {/* AWARDS GRID */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {awards.map((award, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl px-6 py-6 shadow-sm w-full"
            >
              {/* MOBILE: stacked | DESKTOP: inline */}
              <div className="flex flex-col md:flex-row md:items-center gap-3 md:gap-4">
                {/* ICON */}
                <div className="text-3xl md:text-2xl">
                  {award.icon}
                </div>

                {/* TEXT */}
                <div className="space-y-1">
                  <p className="text-sm text-black/50">
                    {award.date}
                  </p>
                  <p className="font-medium">
                    {award.title}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
