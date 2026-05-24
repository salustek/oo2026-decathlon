import { useEffect, useState } from "react";
import type { Sportlane } from "../models/Sportlane";
import type { Riik } from "../models/Riik";
import type { Page } from "../models/Page";

function ManageSportlased() {
  const [data, setData] = useState<Page<Sportlane> | null>(null);
  const [countries, setCountries] = useState<Riik[]>([]);
  const [page, setPage] = useState(0);
  const [newSportlane, setNewSportlane] = useState<{ name: string; country: Riik | null }>({
    name: "",
    country: null,
  });

  const fetchAthletes = (p: number) => {
    fetch(`http://localhost:8090/athletes?page=${p}&size=10`)
      .then(r => r.json())
      .then(setData);
  };

  useEffect(() => {
    fetch("http://localhost:8090/countries")
      .then(r => r.json())
      .then(setCountries);
  }, []);

  useEffect(() => {
    fetchAthletes(page);
  }, [page]);

  const deleteSportlane = (id: number) => {
    fetch(`http://localhost:8090/athletes/${id}`, { method: "DELETE" })
      .then(() => fetchAthletes(page));
  };

  const addSportlane = () => {
    fetch("http://localhost:8090/athletes", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newSportlane),
    })
      .then(r => r.json())
      .then(() => {
        setNewSportlane({ name: "", country: null });
        fetchAthletes(page);
      });
  };

  return (
    <div className="page">
      <h2>Halda sportlasi</h2>

      <div className="form-card">
        <div className="form-group">
          <label>Nimi</label>
          <input
            value={newSportlane.name}
            onChange={(e) => setNewSportlane({ ...newSportlane, name: e.target.value })}
          />
        </div>

        <div className="form-group">
          <label>Riik</label>
          <select
            value={newSportlane.country?.id ?? ""}
            onChange={(e) => {
              const selected = countries.find(c => c.id === Number(e.target.value));
              setNewSportlane({ ...newSportlane, country: selected || null });
            }}
          >
            <option value="">Vali riik</option>
            {countries.map(country => (
              <option key={country.id} value={country.id}>
                {country.name}
              </option>
            ))}
          </select>
        </div>

        <button onClick={addSportlane}>Lisa sportlane</button>
      </div>

      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Nimi</th>
            <th>Riik</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {data?.content.map(s => (
            <tr key={s.id}>
              <td>{s.id}</td>
              <td>{s.name}</td>
              <td>{s.country?.name ?? "-"}</td>
              <td>
                <button className="danger" onClick={() => deleteSportlane(Number(s.id))}>
                  Kustuta
                </button>
              </td>
            </tr>
          ))}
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

export default ManageSportlased;
