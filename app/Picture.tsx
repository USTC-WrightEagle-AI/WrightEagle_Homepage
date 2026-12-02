export default function Picture({
  picture,
  className,
  alt = "",
}: {
  picture: {
    img: { src: string; w: number; h: number };
    sources: {
      [key: string]: string;
    };
  };
  className?: string;
  alt?: string;
}) {
  return (
    <picture className={className}>
      {Object.entries(picture.sources).map(([format, images]) => (
        <source srcSet={images} type={`image/${format}`} key={images} />
      ))}
      <img src={picture.img.src} width={picture.img.w} height={picture.img.h} alt={alt} />
    </picture>
  );
}
