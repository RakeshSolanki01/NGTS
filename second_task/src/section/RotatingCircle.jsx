const images = [
  "https://cdn.prod.website-files.com/67c940fe4acccb784784aa90/67e3ed80623a988d63085b92_hero-02.avif",
  "https://cdn.prod.website-files.com/67c940fe4acccb784784aa90/67e3ed856ccbcbf4ef43d021_hero-03.avif",
  "https://cdn.prod.website-files.com/67c940fe4acccb784784aa90/67e3ed858086c4f9184ebe58_hero-04.avif",
  "https://cdn.prod.website-files.com/67c940fe4acccb784784aa90/67e3ed855842decdf34808cd_hero-05.avif",
  "https://cdn.prod.website-files.com/67c940fe4acccb784784aa90/67e3ed85b509dcb02a8c567e_hero-01.avif",
  "https://cdn.prod.website-files.com/67c940fe4acccb784784aa90/67e3eda156c8c989c8bd5f10_hero-06.avif",
];

export default function RotatingCircle() {
  return (
    <div className="relative w-150 h-150 animate-spin-slow">
      {images.map((src, i) => {
        const angle = (360 / images.length) * i;
        return (
          <div
            key={i}
            className="absolute top-1/2 left-1/2"
            style={{
              transform: `rotate(${angle}deg) translateX(260px) rotate(-${angle}deg)`,
            }}
          >
            <img
              src={src}
              className="w-40 h-56 object-cover rounded-xl shadow-xl"
              alt=""
            />
          </div>
        );
      })}
    </div>
  );
}
