"use client";
import { useEffect, useState } from "react";
import api from "@/lib/api";
import HeroCard from "@/components/HeroCard";
import Pagination from "@/components/Pagination";
import Link from "next/link";

export default function HeroesPage() {
  const [heroes, setHeroes] = useState<any[]>([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    api.get(`/heroes?page=${page}&limit=5`).then((res) => {
      setHeroes(res.data.data);
      setTotalPages(res.data.lastPage);
    });
  }, [page]);

  return (
    <div className="container">
      <div className="flex flex-between mb-4">
        <h1 className="page-title">Superheroes</h1>
        <Link href="/create" className="btn">
          Create new hero
        </Link>
      </div>

      <div className="grid grid-3 gap-4">
        {heroes.map((hero) => (
          <HeroCard key={hero.id} hero={hero} />
        ))}
      </div>

      <Pagination page={page} totalPages={totalPages} onPageChange={setPage} />
    </div>
  );
}