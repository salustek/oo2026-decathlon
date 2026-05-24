import { useEffect, useState } from "react";
import type { Sportlane } from "../models/Sportlane";
import type { Riik } from "../models/Riik";
import type { Page } from "../models/Page";

function HomePage() {
  const [data, setData] = useState<Page<Sportlane> | null>(null);
  const [countries, setCountries] = useState<Riik[]>([]);
  const [page, setPage] = useState(0);
  const [riikId, setRiikId] = useState<number | null>(null);
  const [sortByResult, setSortByResult] = useState(false);

  useEffect(() => {
    fetch("http://localhost:8090/countries")
      .then(r => r.json())
      .then(setCountries);
  }, []);

  useEffect(() => {
    const params = new URLSearchParams({ page: String(page), size: "10", sortByResult: String(sortByResult) });
    if (riikId !== null) params.set("riikId", String(riikId));
    fetch(`http://localhost:8090/athletes?${params}`)
      .then(r => r.json())
      .then(setData);
  }, [page, riikId, sortByResult]);

  const handleRiik = (id: number | null) => { setRiikId(id); setPage(0); };
  const handleSort = (byResult: boolean) => { setSortByResult(byResult); setPage(0); };

  return (
    <div className="page">
      <h2>Sportlased</h2>

      <div className="toolbar">
        <button className={!sortByResult ? "active" : ""} onClick={() => handleSort(false)}>
          Registreerimisjärjekord
        </button>
        <button className={sortByResult ? "active" : ""} onClick={() => handleSort(true)}>
          Tulemuse järgi
        </button>
      </div>

      <div className="toolbar">
        <button className={riikId === null ? "active" : ""} onClick={() => handleRiik(null)}>
          Kõik riigid
        </button>
        {countries.map(country => (
          <button
            key={country.id}
            className={riikId === country.id ? "active" : ""}
            onClick={() => handleRiik(country.id)}
          >
            {country.name}
          </button>
        ))}
      </div>

      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Nimi</th>
            <th>Riik</th>
          </tr>
        </thead>
        <tbody>
          {data?.content.map(s => (
            <tr key={s.id}>
              <td>{s.id}</td>
              <td>{s.name}</td>
              <td>{s.country?.name ?? "-"}</td>
            </tr>
          ))}
          {(!data || data.content.length === 0) && (
            <tr><td colSpan={3}>Sportlasi ei leitud</td></tr>
          )}
        </tbody>
      </table>

      {data && data.totalPages > 1 && (
        <div className="toolbar" style={{ marginTop: 16 }}>
          <button onClick={() => setPage(p => p - 1)} disabled={page === 0}>
            ← Eelmine
          </button>
          <span style={{ padding: "7px 16px" }}>
            Lehekülg {page + 1} / {data.totalPages}
          </span>
          <button onClick={() => setPage(p => p + 1)} disabled={page >= data.totalPages - 1}>
            Järgmine →
          </button>
        </div>
      )}
    </div>
  );
}

export default HomePage;
