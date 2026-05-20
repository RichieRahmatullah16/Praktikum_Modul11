import { useState } from "react";
import ActivityList from "./ActivityList";

function App() {
  const [aktivitas, setAktivitas] = useState([
    { id: 1, nama: "Belajar React" },
    { id: 2, nama: "Mengerjakan Praktikum" },
    { id: 3, nama: "Review Materi" },
  ]);

  const [input, setInput] = useState("");
  const [nextId, setNextId] = useState(4);

  function tambahAktivitas() {
    if (!input.trim()) return; 
    const aktivitasBaru = { id: nextId, nama: input.trim() };
    setAktivitas([...aktivitas, aktivitasBaru]);
    setNextId(nextId + 1);
    setInput(""); 
  }

  function hapusAktivitas(id) {
    setAktivitas(aktivitas.filter((item) => item.id !== id));
  }

  function handleKeyDown(e) {
    if (e.key === "Enter") tambahAktivitas();
  }

  return (
    <div style={styles.container}>
      <h2 style={styles.judul}>📋 Daftar Aktivitas Mahasiswa</h2>

      <div style={styles.inputRow}>
        <input
          type="text"
          placeholder="Masukkan nama aktivitas..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          style={styles.input}
        />
        <button
          onClick={tambahAktivitas}
          disabled={!input.trim()}
          style={styles.btnTambah}
        >
          + Tambah
        </button>
      </div>

      {aktivitas.length > 0 && (
        <p style={styles.keterangan}>
          Jumlah aktivitas: <strong>{aktivitas.length}</strong>
        </p>
      )}

      <ActivityList items={aktivitas} onHapus={hapusAktivitas} />
    </div>
  );
}

const styles = {
  container: {
    maxWidth: "540px",
    margin: "40px auto",
    padding: "28px",
    background: "#ffffff",
    borderRadius: "12px",
    boxShadow: "0 2px 16px rgba(0,0,0,0.08)",
    fontFamily: "sans-serif",
  },
  judul: {
    fontSize: "20px",
    fontWeight: "600",
    marginBottom: "20px",
    color: "#111",
  },
  inputRow: {
    display: "flex",
    gap: "8px",
    marginBottom: "16px",
  },
  input: {
    flex: 1,
    padding: "9px 14px",
    fontSize: "14px",
    border: "1px solid #ddd",
    borderRadius: "8px",
    outline: "none",
  },
  btnTambah: {
    padding: "9px 18px",
    background: "#3B6D11",
    color: "#fff",
    border: "none",
    borderRadius: "8px",
    fontSize: "14px",
    cursor: "pointer",
    fontWeight: "500",
  },
  keterangan: {
    fontSize: "13px",
    color: "#666",
    marginBottom: "12px",
  },
};

export default App;