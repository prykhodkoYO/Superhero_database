"use client";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import api from "@/lib/api";
import HeroForm from "@/components/HeroForm";

export default function EditHeroPage() {
  const { id } = useParams();
  const [hero, setHero] = useState<any>(null);

  useEffect(() => {
    api.get(`/heroes/${id}`).then((res) => setHero(res.data));
  }, [id]);

  if (!hero) return <p>Loading...</p>;

  return (
    <div className="container">
      <h1 className="page-title-with-margin">Edit Hero</h1>
      <HeroForm hero={hero} />
    </div>
  );
}