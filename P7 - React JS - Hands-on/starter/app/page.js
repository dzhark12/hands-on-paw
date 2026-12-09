// TODO 1.2: tampilkan 3 + (A mod 3) KartuMatkul dengan map dan key
// TODO 2: tombol Ambil mata kuliah, total SKS di atas, batas 20 + B SKS (butuh "use client")
// TODO 3: ganti array tetap dengan data dari /matkul.json (useEffect, teks memuat, pesan gagal)
"use client";
import { useEffect, useState } from "react";
import KartuMatkul from "../components/KartuMatkul";

const matkul = [
  { kode: "IF25-22014", nama: "Pengembangan Aplikasi Web", sks: 3 },
];


function DaftarMatkul() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch("http://localhost:8000/matkul")
      .then((r) => r.ok ? r.json() : Promise.reject(r.status))
      .then(setData).catch(setError)
      .finally(() => setLoading(false));
  }, []);
  if (loading) return <p>Memuat mata kuliah...</p>;
  if (error) return <p role="alert">Gagal memuat. coba lagi.</p>;
  return <ul>{data.map((m) => <li key={m.kode}>{m.nama} ({m.sks} SKS)</li>)}</ul>
}

function FormTambahMatkul() {
  const [form, setForm] = useState({ kode: "", nama: "", sks: 1 });
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState(null);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm({ ...form, [name]: name === "sks" ? Number(value) : value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setErrors({});
    setMessage(null);
    try {
      const r = await fetch("http://localhost:8000/matkul", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const result = await r.json();
      if (r.status === 422) {
        const firstError = result.detail[0];
        const field = firstError.loc.at(-1);
        setErrors({ [field]: firstError.msg });
      } else if (r.status === 201) {
        setMessage("Mata kuliah berhasil ditambahkan");
        setForm({ kode: "", nama: "", sks: 1 });
      } else if (r.status === 409) {
        setErrors({ kode: result.detail });
      } else {
        setMessage("Terjadi kesalahan, coba lagi.");
      }

    } catch (error) {
      setMessage("Tidak bisa terhubung ke FastAPI.");
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <label htmlFor="kode">Kode</label>
      <input id="kode" name="kode" value={form.kode} onChange={handleChange} />
      {errors.kode && <p role="alert">{errors.kode}</p>}

      <label htmlFor="nama">Nama</label>
      <input id="nama" name="nama" value={form.nama} onChange={handleChange} />
      {errors.nama && <p role="alert">{errors.nama}</p>}

      <label htmlFor="sks">SKS</label>
      <input id="sks" name="sks" type="number" value={form.sks} onChange={handleChange} />
      {errors.sks && <p role="alert">{errors.sks}</p>}

      <button type="submit">Tambah mata kuliah</button>
      {message && <p role="status">{message}</p>}
    </form>
  );
}


export default function Beranda() {
  return (
    <main>
      <h1>Mata kuliah</h1>
      <DaftarMatkul />
      <FormTambahMatkul />
    </main>
  );
}
