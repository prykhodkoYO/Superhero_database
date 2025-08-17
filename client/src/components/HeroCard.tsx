import Link from "next/link";
import Image from "next/image";

export default function HeroCard({ hero }: { hero: any }) {
  const firstImage = hero.image;

  const image = firstImage ? (
    <img
      src={`http://localhost:3001/uploads/${firstImage}`}
      alt={hero.nickname}
      className="hero-image"
    />
  ) : (
    <Image
      src="/placeholder.png"
      alt={hero.nickname}
      width={150}
      height={150}
      className="hero-image"
    />
  );

  return (
    <Link href={`/heroes/${hero.id}`} className="card text-center">
      {image}
      <h2 className="hero-card-title">{hero.nickname}</h2>
    </Link>
  );
}