import { useState } from "react";
import { db, auth } from "../firebase";
import { collection, addDoc, getDocs, query, where } from "firebase/firestore";

export default function Farmer() {
  const [tab, setTab] = useState("add");
  const [crop, setCrop] = useState("");
  const [quantity, setQuantity] = useState("");
  const [price, setPrice] = useState("");
  const [myProduce, setMyProduce] = useState([]);

  const addProduce = async () => {
    await addDoc(collection(db, "produce"), {
      crop,
      quantity,
      price,
      farmerId: auth.currentUser.uid,
      status: null
    });
    alert("Produce added");
  };

  const fetchMyProduce = async () => {
    const q = query(
      collection(db, "produce"),
      where("farmerId", "==", auth.currentUser.uid)
    );
    const snap = await getDocs(q);
    setMyProduce(snap.docs.map(d => ({ id: d.id, ...d.data() })));
  };

  return (
    <div className="page farmer">
      <div className="container">
        <h1>Farmer Dashboard</h1>

        <div className="tabs">
          <button onClick={() => setTab("add")}>Add Produce</button>
          <button onClick={() => setTab("my")}>My Produce</button>
        </div>

        {tab === "add" && (
          <div className="card">
            <input placeholder="Crop" onChange={e => setCrop(e.target.value)} />
            <input placeholder="Quantity (kg)" onChange={e => setQuantity(e.target.value)} />
            <input placeholder="Price / kg" onChange={e => setPrice(e.target.value)} />
            <button onClick={addProduce}>Add</button>
          </div>
        )}

        {tab === "my" && (
          <>
            <button onClick={fetchMyProduce}>Refresh</button>
            <div className="grid">
              {myProduce.map(p => (
                <div key={p.id} className="card">
                  <h3>{p.crop}</h3>
                  <p>{p.quantity} kg @ ₹{p.price}</p>
                  <p className={`status ${p.status}`}>
                    Status: {p.status ?? "available"}
                  </p>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
