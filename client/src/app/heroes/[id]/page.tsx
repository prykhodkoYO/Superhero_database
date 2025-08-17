"use client";
import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import api from "@/lib/api";
import Link from "next/link";

export default function HeroDetails() {
  const { id } = useParams();
  const router = useRouter();
  const [hero, setHero] = useState<any>(null);

  useEffect(() => {
    api.get(`/heroes/${id}`).then((res) => setHero(res.data));
  }, [id]);

  if (!hero) return <p>Loading...</p>;

  const handleDelete = async () => {
    const confirmed = window.confirm(
      `Are you sure you want to delete ${hero.nickname}? This action cannot be undone.`
    );
    
    if (confirmed) {
      await api.delete(`/heroes/${id}`);
      router.push("/heroes");
    }
  };

  return (
    <div className="container">
      <h1 className="page-title-large">{hero.nickname}</h1>
      
      <div className="hero-detail-item">
        <strong>Real name:</strong> {hero.real_name}
      </div>
      <div className="hero-detail-item">
        <strong>Superpowers:</strong> {hero.superpowers}
      </div>
      <div className="hero-detail-item">
        <strong>Catch phrase:</strong> {hero.catch_phrase}
      </div>
      <div className="hero-detail-item">
        <strong>Description:</strong> {hero.origin_description}
      </div>

      <div className="grid grid-3 gap-4 mt-4">
        {hero.images.map((img: { id: number; url: string }) => (
          <img
            key={img.id}
            src={`http://localhost:3001/uploads/${img.url}`}
            alt="hero"
            className="hero-detail-image"
          />
        ))}
      </div>

      <div className="flex gap-4 mt-4">
        <Link href={`/edit/${hero.id}`} className="btn btn-warning">
          Edit
        </Link>
        <button
          onClick={handleDelete}
          className="btn btn-danger"
        >
          Delete
        </button>
      </div>
    </div>
  );
}