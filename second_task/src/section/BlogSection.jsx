const blogs = [
  {
    title: "The art of storytelling in branding and advertising",
    category: "Digital studio",
    date: "Mar 1, 2025",
    image:
      "https://cdn.prod.website-files.com/67ca9b8de16a4ec3aeba2939/67e255917dd5a73bd3899d89_blog-01.avif",
  },
  {
    title: "How motion graphics can elevate your brand’s",
    category: "Design trends",
    date: "Feb 5, 2025",
    image:
      "https://cdn.prod.website-files.com/67ca9b8de16a4ec3aeba2939/67e255ff2ceb42725e75d1c7_blog-02.avif",
  },
  {
    title: "The changing of copyright laws in the digital world",
    category: "Digital media",
    date: "Feb 8, 2025",
    image:
      "https://cdn.prod.website-files.com/67ca9b8de16a4ec3aeba2939/67e2561d094645914fd5607f_blog-03.avif",
  },
];

export default function BlogSection() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        {/* HEADER */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-16">
          <div>
            <p className="text-sm uppercase tracking-wide text-neutral-500">
              Our insights
            </p>
            <h2 className="text-4xl font-semibold mt-3">
              Latest insights & trends in digital innovation
            </h2>
          </div>

          <a
            href="/blog"
            className="mt-6 md:mt-0 inline-flex items-center gap-3 px-6 py-3 rounded-full bg-black text-white hover:scale-105 transition"
          >
            More articles ↗
          </a>
        </div>

        {/* GRID */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {blogs.map((blog, i) => (
            <div key={i} className="group">
              <div className="overflow-hidden rounded-2xl">
                <img
                  src={blog.image}
                  className="w-full h-[260px] object-cover group-hover:scale-110 transition duration-500"
                />
              </div>

              <div className="mt-6">
                <div className="flex items-center gap-4 text-sm text-neutral-500">
                  <span>{blog.category}</span>
                  <span>{blog.date}</span>
                </div>

                <h3 className="mt-3 text-xl font-semibold group-hover:underline">
                  {blog.title}
                </h3>

                <a
                  href="/blog"
                  className="inline-flex items-center gap-2 mt-4 text-sm font-medium"
                >
                  View post ↗
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
