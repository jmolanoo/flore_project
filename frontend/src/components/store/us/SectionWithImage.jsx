const SectionWithImage = ({ title, description, imgSrc, imgFirst = false }) => {
  return (
    <div
      className={`flex flex-col md:flex-row items-center gap-10 max-w-5xl mx-auto mt-25 px-4 ${
        imgFirst ? "md:flex-row-reverse" : ""
      }`}
    >
      <div className="w-full md:w-1/2 relative group">
        <div className="relative w-full h-full rounded-3xl overflow-hidden shadow-2xl border-4 border-transparent bg-gradient-to-br from-pink-100 to-yellow-100 p-1">
          <img
            src={imgSrc}
            alt={`Imagen de ${title}`}
            className="w-full h-auto rounded-2xl object-cover"
          />
        </div>
      </div>

      <div className="w-full md:w-1/2 text-left">
        <h2 className="section-title mb-6">{title}</h2>
        <div className="description">{description}</div>
      </div>
    </div>
  );
};

export default SectionWithImage;
