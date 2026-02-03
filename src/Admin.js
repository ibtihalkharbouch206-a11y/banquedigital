export default function Admin() {

  const [compte, setCompte] = useState([]);
  const [transaction, setTransaction] = useState([]);

  const API_COMPTES = "";
  const API_TRANSACTIONS = "";

  useEffect(() => {
    fetchCompte();
    fetchTransaction();
  }, []);

  const fetchCompte = async () => {
    const res = await axios.get(API_COMPTES);
    setCompte(res.data);
  };

  const fetchTransaction = async () => {
    const res = await axios.get(API_TRANSACTIONS);
    setTransaction(res.data);
  };

  const totalSolde = compte.reduce((sum, c) => sum + parseFloat(c.solde), 0);
  const totalTransactions = transaction.length;

  return (
    <div className="admin-container">

      <h1>Admin Dashboard</h1>
      <div className="stats">
        <div className="stat-card">
          <h3>Total Comptes</h3>
          <p>{comptes.length}</p>
        </div>

        <div className="stat-card">
          <h3>Total Transactions</h3>
          <p>{totalTransactions}</p>
        </div>

        <div className="stat-card">
          <h3>Solde Global</h3>
          <p>{totalSolde} MAD</p>
        </div>
      </div>

     
      <div >
        <h2>les Comptes</h2>

        <table>
          <thead>
            <tr>
              <th>RIB</th>
              <th>Solde</th>
              <th>Type</th>
              <th>Banque</th>
            </tr>
          </thead>
          <tbody>
            {comptes.map(c => (
              <tr key={c.id}>
                <td>{c.rib}</td>
                <td>{c.solde} MAD</td>
                <td>{c.type}</td>
                <td>{c.nom_banque}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
     <div >
        <h2>les Transactions</h2>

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
            {transactions.map(t => (
              <tr key={t.id} className={t.montant > 10000 ? "high" : ""}>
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

    </div>
  );
}