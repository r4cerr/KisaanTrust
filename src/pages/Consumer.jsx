import { useState } from "react";
import { db, auth } from "../firebase";
import { collection, getDocs, query, where, updateDoc, doc } from "firebase/firestore";

export default function Consumer() {
  const [tab, setTab] = useState("shop");
  const [produce, setProduce] = useState([]);
  const [orders, setOrders] = useState([]);

  const fetchProduce = async () => {
    const q = query(collection(db, "produce"), where("status", "==", null));
    const snap = await getDocs(q);
    setProduce(snap.docs.map(d => ({ id: d.id, ...d.data() })));
  };

  const request = async (id) => {
    await updateDoc(doc(db, "produce", id), {
      status: "requested",
      consumerId: auth.currentUser.uid
    });
    fetchProduce();
  };

  const fetchOrders = async () => {
    const q = query(
      collection(db, "produce"),
      where("consumerId", "==", auth.currentUser.uid)
    );
    const snap = await getDocs(q);
    setOrders(snap.docs.map(d => ({ id: d.id, ...d.data() })));
  };

  return (
    <div className="page consumer">
      <div className="container">
        <h1>Consumer Dashboard</h1>

        <div className="tabs">
          <button onClick={() => setTab("shop")}>Shop</button>
          <button onClick={() => setTab("orders")}>My Orders</button>
        </div>

        {tab === "shop" && (
          <>
            <button onClick={fetchProduce}>Load Produce</button>
            <div className="grid">
              {produce.map(p => (
                <div key={p.id} className="card">
                  <h3>{p.crop}</h3>
                  <p>₹{p.price}</p>
                  <button onClick={() => request(p.id)}>Request</button>
                </div>
              ))}
            </div>
          </>
        )}

        {tab === "orders" && (
          <>
            <button onClick={fetchOrders}>Refresh</button>
            <div className="grid">
              {orders.map(o => (
                <div key={o.id} className="card">
                  <h3>{o.crop}</h3>
                  <p className={`status ${o.status}`}>{o.status}</p>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
