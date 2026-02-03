import { useState, useEffect } from "react";
import axios from "axios";

export default function Historique() {
  const [transaction, setTransaction] = useState([]);
  const [search, setSearch] = useState("");

  const API_URL = "";

  useEffect(() => {
    axios.get(API_URL).then(res => setTransaction(res.data)).catch(err => console.log(err));
  }, []);

  const filteredTransactions = transaction.filter(t =>
    t.type.toLowerCase().includes(search.toLowerCase()) ||
    t.date.includes(search)
  );

  return (
    <div>
      search:
      <input className="search" type="text" placeholder="Rechercher par type ou date" value={search} onChange={(e) => setSearch(e.target.value)}/>
     <table>
        <thead>
          <tr>
            <th>Type</th>
            <th>Source</th>
            <th>Destination</th>
            <th>Montant</th>
            <th>Date</th>
          </tr>
        </thead>
        <tbody>
          {filteredTransactions.length > 0 &&
            filteredTransactions.map(t => (
              <tr key={t.id}>
                <td>{t.type}</td>
                <td>{t.compte_source || "-"}</td>
                <td>{t.compte_dest || "-"}</td>
                <td>{t.montant} MAD</td>
                <td>{t.date}</td>
              </tr>
            ))}
        </tbody>
      </table>
    </div>
  );
}
