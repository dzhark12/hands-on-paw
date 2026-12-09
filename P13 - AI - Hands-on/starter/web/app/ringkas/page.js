"use client";

import { useRef, useState } from "react";

// TODO 3: textarea, tombol Ringkas (mati saat memuat), teks status dengan perkiraan waktu,
//         tombol Batalkan (AbortController), hasil berlabel "Dibuat AI" yang bisa diedit, pesan galat untuk 502
const API = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";
const KATEGORI = ["akademik", "kegiatan", "beasiswa", "lainnya"];

export default function Ringkas() {
  const [teks, setTeks] = useState("");
  const [memuat, setMemuat] = useState(false);
  const [status, setStatus] = useState("");
  const [galat, setGalat] = useState("");
  const [poin, setPoin] = useState("");
  const [kategori, setKategori] = useState("lainnya");
  const kendali = useRef(null);

  async function ringkas(event) {
    event.preventDefault();
    setGalat("");
    setPoin("");
    setStatus("Sedang meringkas. Biasanya perlu 5–15 detik.");
    setMemuat(true);
    kendali.current = new AbortController();

    try {
      const r = await fetch(`${API}/ringkas`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ teks }),
        signal: kendali.current.signal,
      });
      if (!r.ok) {
        if (r.status === 502) throw new Error("502");
        throw new Error(String(r.status));
      }
      const hasil = await r.json();
      setPoin(hasil.poin.join("\n"));
      setKategori(hasil.kategori);
      setStatus("Ringkasan selesai.");
    } catch (e) {
      if (e.name === "AbortError") {
        setStatus("Permintaan dibatalkan.");
      } else if (e.message === "502") {
        setGalat("Model memberi jawaban yang tidak sesuai format. Coba lagi.");
        setStatus("");
      } else {
        setGalat("Tidak bisa menghubungi API. Pastikan server FastAPI berjalan, lalu coba lagi.");
        setStatus("");
      }
    } finally {
      setMemuat(false);
      kendali.current = null;
    }
  }

  function batalkan() {
    kendali.current?.abort();
  }

  return (
    <main style={{ maxWidth: 760, margin: "40px auto", padding: "0 20px", fontFamily: "Arial, sans-serif", color: "#202124" }}>
      <h1>Ringkas pengumuman</h1>
      <p>Tempel pengumuman (minimal 50 karakter), lalu periksa hasil ringkasan sebelum digunakan.</p>

      <form onSubmit={ringkas}>
        <label htmlFor="teks">Teks pengumuman</label>
        <textarea
          id="teks"
          value={teks}
          onChange={(event) => setTeks(event.target.value)}
          rows={9}
          required
          minLength={50}
          maxLength={5007}
          style={{ display: "block", width: "100%", margin: "8px 0", padding: 12, boxSizing: "border-box" }}
        />
        <p>{teks.length} / 5007 karakter</p>
        <button type="submit" disabled={memuat || teks.trim().length < 50}>
          {memuat ? "Merangkum…" : "Ringkas"}
        </button>{" "}
        {memuat && <button type="button" onClick={batalkan}>Batal</button>}
      </form>

      {status && <p role="status" aria-live="polite">{status}</p>}
      {galat && <p role="alert" style={{ color: "#a32121" }}>{galat}</p>}

      {poin && (
        <section aria-labelledby="hasil-title" style={{ marginTop: 28 }}>
          <h2 id="hasil-title">Hasil ringkasan</h2>
          <p><strong>Dibuat AI</strong> — periksa dan edit sebelum dipakai.</p>
          <label htmlFor="hasil-poin">Poin ringkasan</label>
          <textarea
            id="hasil-poin"
            value={poin}
            onChange={(event) => setPoin(event.target.value)}
            rows={5}
            style={{ display: "block", width: "100%", margin: "8px 0 16px", padding: 12, boxSizing: "border-box" }}
          />
          <label htmlFor="hasil-kategori">Kategori</label>{" "}
          <select id="hasil-kategori" value={kategori} onChange={(event) => setKategori(event.target.value)}>
            {KATEGORI.map((item) => <option key={item} value={item}>{item}</option>)}
          </select>
        </section>
      )}

      <section aria-labelledby="risiko-title" style={{ marginTop: 32 }}>
        <h2 id="risiko-title">Risiko penggunaan AI untuk KRS</h2>
        <ol>
          <li>Ringkasan AI bisa keliru soal jadwal atau syarat mata kuliah. Periksa hasil dengan pengumuman resmi sebelum mengambil keputusan.</li>
          <li>Teks yang dikirim bisa memuat data pribadi mahasiswa. Jangan masukkan NIM, nilai, atau data pribadi yang tidak diperlukan.</li>
        </ol>
      </section>
    </main>
  );
}
