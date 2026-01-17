export default function CTASection() {
  return (
    <section className="relative py-28 overflow-hidden bg-neutral-950 text-white">
      <div className="relative z-10 max-w-6xl mx-auto px-6">
        <h2 className="text-4xl md:text-6xl font-semibold leading-tight">
          Let’s Make an Impact{" "}
          <span className="text-neutral-400">together</span>
        </h2>

        <p className="mt-6 max-w-xl text-neutral-400">
          Dictum interdum massa ultricies risus enim ipsum in. Eget vel
          bibendum amet lectus morbi neque consequat sit.
        </p>

        <a
          href="/contact-us"
          className="inline-flex items-center gap-3 mt-10 px-8 py-4 rounded-full bg-white text-black font-medium hover:scale-105 transition"
        >
          Contact us
          <span>↗</span>
        </a>
      </div>

      {/* FLOATING IMAGES */}
      <img
        src="https://cdn.prod.website-files.com/67c940fe4acccb784784aa90/67da8785c79d70da558d0741_cta-01.png"
        className="absolute top-10 left-10 w-24 md:w-40 rotate-6"
      />
      <img
        src="https://cdn.prod.website-files.com/67c940fe4acccb784784aa90/67da8788d0190aba829918e4_cta-02.png"
        className="absolute top-1/2 right-10 w-24 md:w-40 -rotate-6"
      />
      <img
        src="https://cdn.prod.website-files.com/67c940fe4acccb784784aa90/67da878587e31cff3745cfb0_cta-03.png"
        className="absolute bottom-10 left-1/2 w-24 md:w-40 -translate-x-1/2"
      />
    </section>
  );
}
