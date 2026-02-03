export default function Navbar({ role }) {

  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <nav className="navbar">

      <h2>MyBank</h2>

      <ul>
        {role === "client" && (
          <>
            <li><Link to="/compte">Compte</Link></li>
            <li><Link to="/transaction">Transaction</Link></li>
            <li><Link to="/historique">Historique</Link></li>
          </>
        )}

        {role === "admin" && (
          <>
            <li><Link to="/admin">Dashboard</Link></li>
            <li><Link to="/admin/compte">Compte</Link></li>
            <li><Link to="/admin/transaction">Transaction</Link></li>
          </>
        )}
      </ul>

    </nav>
  );
}