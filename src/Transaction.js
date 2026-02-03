import { useEffect, useState } from "react";

export default function Transaction (){
    const[Transaction,setTransaction]=useState([]);
    const[type,setType]=useState("depot");
    const[source,setSource]=useState("");
    const[dest,setDest]=useState("");
    const[montant,setMontant]=useState("");
    
    const API_URL=""
    const fetchTransaction=async()=>{
        const res =await axios.get(API_URL);
        setTransaction(res.data);
    }
    useEffect(()=>{
        fetchTransaction();
    },[]);
    const handleSubmit=async(e)=>{e.prevantdefault()
        await axios.post(API_URL,{ type,
        source: type==='depot'? null :source,
        dest:type==='retrait'? null :dest,
        montant,
    })
    }
    fetchTransaction()
    setSource("")
    setDest("")
    setMontant("")
    
    return(
        <div>
            <h1>Transaction</h1>
         <form onSubmit={handleSubmit}>
         type:<select value={type}onChange={(e)=>setType(e.target.value)}>
            <option value="depot"> </option>
            <option value="retrait"> </option>
            <option value="virement"> </option>
         </select>,
         {type !== "depot" &&(
            <>
            source:<input value={source} onChange={(e)=>setSource(e.target.value)}/>
            </>
         )}
          {type !== "retrait" &&(
            <>
            dest:<input value={dest} onChange={(e)=>setDest(e.target.value)}/>
            </>
         )}
         montant:<input type="number" value={montant} onChange={(e)=>setMontant(e.traget.value)} required/>
         <button>Envoyer</button>
         </form>
        </div>
    )
}