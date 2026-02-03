import { useState } from "react"

export default function Compte(){
    const[compte,setCompte]=useState([])
    const[rib,setRib]=useState("")
    const[solde,setSolde]=useState("")
    const[type,setType]=useState("courant")
    const[banqueId,setBanqueId]=useState("")

    const API_URL=""
     const fetchCompte=async()=>{
        const res =await axios.get(API_URL);
        setCompte(res.data);
    }
    useEffect(()=>{
            fetchCompte();
        },[]);
        const handleSubmit=async(e)=>{e.prevantdefault()
            await axios.post(API_URL,{ 
                rib,
                solde,
                type,
                banque_id: banqueId
        })
        }
        fetchCompte()
        setRib("")
        setSolde("")
        setBanqueId("")
    
    return(
        <div>
            <h1>Compte</h1>
            <form onSubmit={handleSubmit}>
            rib:<input value={rib} onChange={(e)=>setRib(e.target.value)} required/>
            solde:<input type="number" value={solde} onChange={(e)=>setSolde(e.target.value)}required/>
            type:<select value={type} onChange={(e)=>setType(e.target.value)}>
                <option value="courant"></option>
                <option value="epargne"></option>
            </select>
            banqueId:<select value={banqueId} onChange={(e)=>setBanqueId(e.target.value)} required>
                <option value="">--choisir banque</option>
                <option value="1">Banque Centrale</option>
                <option value="2">Banque Populaire</option>
                <option value="3">Attijariwafa</option>
                <option value="5">Cih Bank</option>
            </select>
            <button>Ajouter</button>
            </form>
            <h2>liste de compte</h2>
            <table>
                <thead>
                    <tr>
                        <th>rib</th>
                        <th>solde</th>
                        <th>type</th>
                        <th>banqueId</th>
                    </tr>
                </thead>
                <tbody>
                  {compte.map(c=>(
                    <tr key={c.id}>
                        <th>{c.rib}</th>
                        <th>{c.solde}</th>
                        <th>{c.type}</th>
                        <th>{c.nombanque}</th>
                    </tr>
                  ))}
                </tbody>
            </table>
        </div>
    )
}