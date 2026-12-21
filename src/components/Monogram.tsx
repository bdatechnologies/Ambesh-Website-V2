interface MonogramProps {
  caption?: string;
  className?: string;
  location?: string;
  since?: string;
  name?: string;
  /** A real photograph to show instead of the monogram artwork. */
  photo?: { src: string; alt: string };
}

export function Monogram({
  className = "",
  location = "Delhi · India",
  since = "Training since 2019",
  name = "Ambesh Kumar Tiwari",
  photo,
}: MonogramProps) {
  if (photo) {
    return (
      <figure className={`group relative overflow-hidden rounded-3xl bg-[#3a2a1e] shadow-lift ${className}`}>
        <img
          src={photo.src}
          alt={photo.alt}
          width={880}
          height={1100}
          loading="eager"
          fetchPriority="high"
          className="absolute inset-0 h-full w-full object-cover object-[50%_30%] transition-transform duration-700 group-hover:scale-[1.03]"
        />
        <div className="absolute inset-0 bg-linear-to-t from-black/65 via-black/0 to-black/0" />
        <div className="absolute bottom-6 left-6 right-6 flex justify-between text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-white">
          <span>{location}</span>
          <span>{since}</span>
        </div>
      </figure>
    );
  }
  return (
    <figure className={`group relative overflow-hidden rounded-3xl ${className}`}>
      <div className="absolute inset-0 bg-black" />
      <div
        className="absolute inset-0 opacity-15"
        style={{
          backgroundImage:
            "linear-gradient(white 1px, transparent 1px), linear-gradient(90deg, white 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      />
      <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-white/10 blur-3xl" />
      <div className="absolute -bottom-24 -left-16 h-72 w-72 rounded-full bg-white/10 blur-3xl" />

      <img
        src="/ambesh-kumar-tiwari-monogram.png"
        alt={name}
        className="absolute bottom-0 left-0 w-full h-auto object-contain object-bottom scale-125 translate-y-8 transition-transform duration-500 group-hover:scale-130 group-hover:translate-y-7 origin-bottom"
        loading="lazy"
      />
      <div className="absolute inset-0 bg-linear-to-t from-black/70 via-black/0 to-black/0" />

      <div className="absolute bottom-6 left-6 right-6 flex justify-between text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-white">
        <span>{location}</span>
        <span>{since}</span>
      </div>
    </figure>
  );
}
