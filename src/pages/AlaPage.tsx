import { useEffect, useRef, useState } from "react";
import { useParams } from "react-router-dom";
import type { Tulemus } from "../models/Tulemus";
import type { Spordiala } from "../models/Spordiala";
import type { Page } from "../models/Page";

function AlaPage() {
  const { spordialaId } = useParams<{ spordialaId: string }>();
  const [data, setData] = useState<Page<Tulemus> | null>(null);
  const [spordiala, setSpordiala] = useState<Spordiala | null>(null);
  const [page, setPage] = useState(0);
  const [sortDir, setSortDir] = useState("desc");
  const prevSpordialaId = useRef(spordialaId);

  useEffect(() => {
    fetch("http://localhost:8090/spordialad")
      .then(r => r.json())
      .then((list: Spordiala[]) => {
        setSpordiala(list.find(s => String(s.id) === spordialaId) ?? null);
      });
  }, [spordialaId]);

  useEffect(() => {
    let fetchPage = page;
    if (prevSpordialaId.current !== spordialaId) {
      prevSpordialaId.current = spordialaId;
      fetchPage = 0;
      setPage(0);
    }
    fetch(`http://localhost:8090/tulemused?spordialaId=${spordialaId}&page=${fetchPage}&size=10&sortDir=${sortDir}`)
      .then(r => r.json())
      .then(setData);
  }, [spordialaId, page, sortDir]);

  const handleSort = (dir: string) => {
    setSortDir(dir);
    setPage(0);
  };

  return (
    <div className="page">
      <h2>{spordiala?.name ?? "Ala"}</h2>

      <div className="toolbar">
        <button className={sortDir === "desc" ? "active" : ""} onClick={() => handleSort("desc")}>
          Kõrgemad enne
        </button>
        <button className={sortDir === "asc" ? "active" : ""} onClick={() => handleSort("asc")}>
          Madalamad enne
        </button>
      </div>

      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Sportlane</th>
            <th>Punktid</th>
          </tr>
        </thead>
        <tbody>
          {data?.content.map(t => (
            <tr key={t.id}>
              <td>{t.id}</td>
              <td>{t.sportlane?.name}</td>
              <td>{t.punktid}</td>
            </tr>
          ))}
          {(!data || data.content.length === 0) && (
            <tr><td colSpan={3}>Tulemusi ei leitud</td></tr>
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

export default AlaPage;
