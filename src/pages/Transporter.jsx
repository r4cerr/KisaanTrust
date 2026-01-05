import { useState } from "react";
import { db, auth } from "../firebase";
import { collection, getDocs, query, where, updateDoc, doc } from "firebase/firestore";

export default function Transporter() {
  const [tab, setTab] = useState("jobs");
  const [jobs, setJobs] = useState([]);
  const [my, setMy] = useState([]);

  const fetchJobs = async () => {
    const q = query(collection(db, "produce"), where("status", "==", "requested"));
    const snap = await getDocs(q);
    setJobs(snap.docs.map(d => ({ id: d.id, ...d.data() })));
  };

  const accept = async (id) => {
    await updateDoc(doc(db, "produce", id), {
      status: "assigned",
      transporterId: auth.currentUser.uid
    });
    fetchJobs();
  };

  const fetchMy = async () => {
    const q = query(
      collection(db, "produce"),
      where("transporterId", "==", auth.currentUser.uid)
    );
    const snap = await getDocs(q);
    setMy(snap.docs.map(d => ({ id: d.id, ...d.data() })));
  };

  const deliver = async (id) => {
    await updateDoc(doc(db, "produce", id), {
      status: "delivered"
    });
    fetchMy();
  };

  return (
    <div className="page transporter">
      <div className="container">
        <h1>Transporter Dashboard</h1>

        <div className="tabs">
          <button onClick={() => setTab("jobs")}>Jobs</button>
          <button onClick={() => setTab("my")}>My Deliveries</button>
        </div>

        {tab === "jobs" && (
          <>
            <button onClick={fetchJobs}>Load Jobs</button>
            <div className="grid">
              {jobs.map(j => (
                <div key={j.id} className="card">
                  <h3>{j.crop}</h3>
                  <button onClick={() => accept(j.id)}>Accept</button>
                </div>
              ))}
            </div>
          </>
        )}

        {tab === "my" && (
          <>
            <button onClick={fetchMy}>Refresh</button>
            <div className="grid">
              {my.map(m => (
                <div key={m.id} className="card">
                  <h3>{m.crop}</h3>
                  <p>{m.status}</p>
                  {m.status === "assigned" && (
                    <button onClick={() => deliver(m.id)}>Mark Delivered</button>
                  )}
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
