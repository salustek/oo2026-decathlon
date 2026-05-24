import { useState, useEffect } from "react";
import type { Tulemus } from "../models/Tulemus";
import type { Sportlane } from "../models/Sportlane";
import type { Spordiala } from "../models/Spordiala";

function LisaTulemused() {
  const [tulemus, setTulemus] = useState<Tulemus[]>([]);
  const [sportlased, setSportlane] = useState<Sportlane[]>([]);
  const [spordialad, setSpordiala] = useState<Spordiala[]>([]);
  const [newTulemus, setNewTulemus] = useState<{
    punktid: number;
    spordiala: Spordiala | null;
    sportlane: Sportlane | null;
  }>({
    punktid: 0,
    spordiala: null,
    sportlane: null,
  });

  useEffect(() => {
    fetch("http://localhost:8090/spordialad")
      .then(r => r.json())
      .then(setSpordiala);

    fetch("http://localhost:8090/athletes?size=1000")
      .then(r => r.json())
      .then(json => setSportlane(json.content));

    fetch("http://localhost:8090/tulemused?size=10")
      .then(r => r.json())
      .then(json => setTulemus(json.content));
  }, []);

  const addTulemus = () => {
    fetch("http://localhost:8090/tulemused", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        punktid: newTulemus.punktid,
        spordialaId: newTulemus.spordiala?.id,
        sportlaneId: newTulemus.sportlane?.id,
      }),
    })
      .then(r => r.json())
      .then((created) => {
        setTulemus([created, ...tulemus]);
        setNewTulemus({ punktid: 0, spordiala: null, sportlane: null });
      });
  };

  return (
    <div className="page">
      <h2>Lisa tulemus</h2>

      <div className="form-card">
        <div className="form-group">
          <label>Punktid</label>
          <input
            type="number"
            value={newTulemus.punktid}
            onChange={(e) => setNewTulemus({ ...newTulemus, punktid: Number(e.target.value) })}
          />
        </div>

        <div className="form-group">
          <label>Sportlane</label>
          <select
            value={newTulemus.sportlane?.id ?? ""}
            onChange={(e) => {
              const selected = sportlased.find(c => c.id === Number(e.target.value));
              setNewTulemus({ ...newTulemus, sportlane: selected || null });
            }}
          >
            <option value="">Vali sportlane</option>
            {sportlased.map(sportlane => (
              <option key={sportlane.id} value={sportlane.id}>
                {sportlane.name}
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label>Spordiala</label>
          <select
            value={newTulemus.spordiala?.id ?? ""}
            onChange={(e) => {
              const selected = spordialad.find(c => c.id === Number(e.target.value));
              setNewTulemus({ ...newTulemus, spordiala: selected || null });
            }}
          >
            <option value="">Vali spordiala</option>
            {spordialad.map(spordiala => (
              <option key={spordiala.id} value={spordiala.id}>
                {spordiala.name}
              </option>
            ))}
          </select>
        </div>

        <button onClick={addTulemus}>Lisa tulemus</button>
      </div>
    </div>
  );
}

export default LisaTulemused;
