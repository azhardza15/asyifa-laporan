import { useState } from "react";

const initialForm = {
  minggu: "1", bulan: "Maret", tahun: "2026", pic: "",
  leads_masuk: "", leads_wa: "", leads_ig: "", leads_tiktok: "", leads_google: "", leads_offline: "", leads_agen: "",
  leads_closing: "", leads_proses: "", leads_tidak_respon: "", leads_gagal: "",
  iklan_meta_spend: "", iklan_meta_reach: "", iklan_meta_leads: "", iklan_meta_ctr: "", iklan_meta_cpl: "", iklan_meta_status: "Jalan",
  iklan_tiktok_spend: "", iklan_tiktok_views: "", iklan_tiktok_leads: "", iklan_tiktok_status: "Jalan",
  iklan_google_spend: "", iklan_google_klik: "", iklan_google_leads: "", iklan_google_posisi: "Halaman 1",
  konten_tiktok_post: "", konten_tiktok_views: "", konten_tiktok_best: "",
  konten_ig_post: "", konten_ig_reach: "", konten_ig_best: "",
  konten_followers_ig: "", konten_followers_tiktok: "",
  agen_aktif: "", agen_baru: "", agen_jamaah: "", agen_terbaik: "",
  offline_keliling: "", offline_pengajian: "", offline_corporate: "", offline_alumni: "",
  jamaah_dp: "", jamaah_lunas: "", jamaah_total_bulan: "",
  highlight: "", kendala: "", rencana: "", budget_terpakai: "", budget_sisa: ""
};

const statusColor = { "Jalan": "bg-green-100 text-green-700", "Pause": "bg-yellow-100 text-yellow-700", "Stop": "bg-red-100 text-red-700" };

function generateWAText(form, konversi) {
  return `🕋 *LAPORAN MINGGUAN MARKETING ASYIFA*
━━━━━━━━━━━━━━━━━━━━━━
📅 Minggu ke  : ${form.minggu}
📆 Bulan      : ${form.bulan} ${form.tahun}
👤 PIC        : ${form.pic || "-"}
━━━━━━━━━━━━━━━━━━━━━━

📩 *1. LEADS*
Total leads   : ${form.leads_masuk||0} orang

- WhatsApp    : ${form.leads_wa||0}
- Instagram   : ${form.leads_ig||0}
- TikTok      : ${form.leads_tiktok||0}
- Google      : ${form.leads_google||0}
- Offline     : ${form.leads_offline||0}
- Agen        : ${form.leads_agen||0}

✅ Closing    : ${form.leads_closing||0} orang
🔄 Proses     : ${form.leads_proses||0} orang
😶 Tdk respon : ${form.leads_tidak_respon||0} orang
❌ Batal      : ${form.leads_gagal||0} orang
📊 Konversi   : ${konversi}%

━━━━━━━━━━━━━━━━━━━━━━
📢 *2. IKLAN*

📘 Meta Ads:

- Spend       : Rp ${form.iklan_meta_spend||0}
- Reach       : ${form.iklan_meta_reach||0}
- Leads       : ${form.iklan_meta_leads||0}
- CTR         : ${form.iklan_meta_ctr||0}%
- Biaya/lead  : Rp ${form.iklan_meta_cpl||0}
- Status      : ${form.iklan_meta_status}

🎵 TikTok Ads:

- Spend       : Rp ${form.iklan_tiktok_spend||0}
- Views       : ${form.iklan_tiktok_views||0}
- Leads       : ${form.iklan_tiktok_leads||0}
- Status      : ${form.iklan_tiktok_status}

🔍 Google Ads:

- Spend       : Rp ${form.iklan_google_spend||0}
- Klik        : ${form.iklan_google_klik||0}
- Leads       : ${form.iklan_google_leads||0}
- Posisi      : ${form.iklan_google_posisi}

━━━━━━━━━━━━━━━━━━━━━━
🎬 *3. KONTEN*
TikTok: ${form.konten_tiktok_post||0} video | Views: ${form.konten_tiktok_views||0} | +${form.konten_followers_tiktok||0} followers
IG: ${form.konten_ig_post||0} post | Reach: ${form.konten_ig_reach||0} | +${form.konten_followers_ig||0} followers
Konten terbaik TikTok: ${form.konten_tiktok_best||"-"}
Konten terbaik IG: ${form.konten_ig_best||"-"}

━━━━━━━━━━━━━━━━━━━━━━
🤝 *4. AGEN & OFFLINE*
Agen aktif: ${form.agen_aktif||0} | Baru: ${form.agen_baru||0} | Jamaah dari agen: ${form.agen_jamaah||0}
Agen terbaik: ${form.agen_terbaik||"-"}
Keliling tabungan: ${form.offline_keliling||0}x | Pengajian: ${form.offline_pengajian||0}x
Corporate: ${form.offline_corporate||0}x | Alumni: ${form.offline_alumni||0} orang

━━━━━━━━━━━━━━━━━━━━━━
🕌 *5. JAMAAH*
DP minggu ini : ${form.jamaah_dp||0} orang
Lunas         : ${form.jamaah_lunas||0} orang
Total bulan ini: ${form.jamaah_total_bulan||0} orang

━━━━━━━━━━━━━━━━━━━━━━
💰 *6. BUDGET*
Terpakai : Rp ${form.budget_terpakai||0}
Sisa     : Rp ${form.budget_sisa||0}

━━━━━━━━━━━━━━━━━━━━━━
📝 *7. EVALUASI*
🏆 Highlight: ${form.highlight||"-"}
⚠️ Kendala: ${form.kendala||"-"}
📅 Rencana: ${form.rencana||"-"}

*Haji & Umroh — Asyifa Aja 🕋*`;
}

export default function App() {
  const [form, setForm] = useState(initialForm);
  const [tab, setTab] = useState(0);
  const [view, setView] = useState("form");
  const [history, setHistory] = useState([]);
  const [saveMsg, setSaveMsg] = useState("");
  const [copied, setCopied] = useState(false);

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));
  const inp = (k, placeholder = "", type = "text") => (
    <input type={type} placeholder={placeholder} value={form[k]}
      onChange={e => set(k, e.target.value)}
      className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-400 bg-white" />
  );
  const sel = (k, opts) => (
    <select value={form[k]} onChange={e => set(k, e.target.value)}
      className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-400 bg-white">
      {opts.map(o => <option key={o}>{o}</option>)}
    </select>
  );
  const txt = (k, placeholder = "", rows = 2) => (
    <textarea rows={rows} placeholder={placeholder} value={form[k]} onChange={e => set(k, e.target.value)}
      className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-400 bg-white resize-none" />
  );

  const tabs = ["📋 Info", "📩 Leads", "📢 Iklan", "🎬 Konten", "🤝 Agen", "🚶 Offline", "🕌 Jamaah", "📝 Evaluasi"];
  const totalLeads = parseInt(form.leads_masuk) || 0;
  const konversi = totalLeads > 0 ? (((parseInt(form.leads_closing) || 0) / totalLeads) * 100).toFixed(1) : "0";
  const waText = generateWAText(form, konversi);

  const handleSave = () => {
    const entry = { ...form, konversi, savedAt: new Date().toLocaleString("id-ID") };
    const newHistory = [entry, ...history];
    setHistory(newHistory);
    setSaveMsg("✅ Laporan tersimpan!");
    setTimeout(() => setSaveMsg(""), 2500);
    setView("preview");
  };

  const handleCopyWA = () => {
    navigator.clipboard.writeText(waText).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    });
  };

  const handleExportCSV = () => {
    const data = history.length > 0 ? history : [{ ...form, konversi }];
    const keys = Object.keys(data[0]);
    const csv = [keys.join(","), ...data.map(r => keys.map(k => `"${(r[k]||"").toString().replace(/"/g,'""')}"`).join(","))].join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `asyifa_laporan_${form.bulan}_${form.tahun}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleExportJSON = () => {
    const data = history.length > 0 ? history : [{ ...form, konversi }];
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `asyifa_laporan_${form.bulan}_${form.tahun}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleNewForm = () => { setForm(initialForm); setTab(0); setView("form"); };

  if (view === "preview") return (
    <div className="min-h-screen bg-gray-50 pb-10">
      <div className="bg-green-700 text-white px-4 py-4">
        <div className="max-w-2xl mx-auto flex items-center gap-3">
          <span className="text-2xl">🕋</span>
          <div><h1 className="font-bold">Asyifa Tour & Travel</h1><p className="text-green-200 text-xs">Preview & Simpan Laporan</p></div>
        </div>
      </div>
      <div className="max-w-2xl mx-auto px-4 pt-5 space-y-4">
        <div className="grid grid-cols-3 gap-3">
          <div className="bg-white rounded-xl p-3 shadow-sm text-center"><div className="text-2xl font-bold text-green-600">{form.leads_masuk||0}</div><div className="text-xs text-gray-400">Total Leads</div></div>
          <div className="bg-white rounded-xl p-3 shadow-sm text-center"><div className="text-2xl font-bold text-blue-600">{form.leads_closing||0}</div><div className="text-xs text-gray-400">Closing</div></div>
          <div className="bg-white rounded-xl p-3 shadow-sm text-center"><div className="text-2xl font-bold text-purple-600">{konversi}%</div><div className="text-xs text-gray-400">Konversi</div></div>
        </div>

        <div className="bg-white rounded-2xl p-4 shadow-sm">
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-bold text-gray-700 text-sm">📱 Preview Teks WA</h2>
            <button onClick={handleCopyWA} className={`text-xs px-3 py-1.5 rounded-lg font-medium transition-colors ${copied ? "bg-green-100 text-green-700" : "bg-green-600 text-white"}`}>
              {copied ? "✅ Tersalin!" : "📋 Copy WA"}
            </button>
          </div>
          <pre className="text-xs text-gray-600 whitespace-pre-wrap bg-gray-50 rounded-xl p-3 max-h-64 overflow-y-auto font-mono leading-relaxed">{waText}</pre>
        </div>

        <div className="bg-white rounded-2xl p-4 shadow-sm">
          <h2 className="font-bold text-gray-700 text-sm mb-3">💾 Export & Simpan</h2>
          <div className="space-y-2">
            <button onClick={handleExportCSV} className="w-full bg-blue-600 text-white rounded-xl py-3 text-sm font-medium">📊 Download CSV (Excel/Google Sheets)</button>
            <button onClick={handleExportJSON} className="w-full bg-gray-700 text-white rounded-xl py-3 text-sm font-medium">🗃️ Download JSON (Backup data)</button>
            <p className="text-xs text-gray-400 text-center">File tersimpan di folder Downloads</p>
          </div>
        </div>

        {history.length > 0 && (
          <div className="bg-white rounded-2xl p-4 shadow-sm">
            <h2 className="font-bold text-gray-700 text-sm mb-3">🗂️ Riwayat Laporan ({history.length})</h2>
            <div className="space-y-2 max-h-48 overflow-y-auto">
              {history.map((h, i) => (
                <div key={i} className="flex items-center justify-between bg-gray-50 rounded-xl px-3 py-2">
                  <div>
                    <p className="text-sm font-medium text-gray-700">Minggu {h.minggu} — {h.bulan} {h.tahun}</p>
                    <p className="text-xs text-gray-400">{h.savedAt} · {h.leads_masuk||0} leads · {h.leads_closing||0} closing</p>
                  </div>
                  <button onClick={() => { setForm(h); setView("form"); setTab(0); }} className="text-xs text-green-600 font-medium">Edit</button>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="flex gap-3">
          <button onClick={() => setView("form")} className="flex-1 bg-gray-100 text-gray-700 rounded-xl py-3 text-sm font-medium">← Edit</button>
          <button onClick={handleNewForm} className="flex-1 bg-green-600 text-white rounded-xl py-3 text-sm font-medium">+ Laporan Baru</button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50 pb-10">
      <div className="bg-green-700 text-white px-4 py-4">
        <div className="max-w-2xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="text-2xl">🕋</span>
            <div><h1 className="font-bold">Asyifa Tour & Travel</h1><p className="text-green-200 text-xs">Laporan Mingguan Marketing</p></div>
          </div>
          {history.length > 0 && (
            <button onClick={() => setView("preview")} className="bg-green-600 border border-green-400 text-white text-xs px-3 py-1.5 rounded-lg">
              🗂️ {history.length} Laporan
            </button>
          )}
        </div>
      </div>

      <div className="bg-white border-b border-gray-100 sticky top-0 z-10">
        <div className="max-w-2xl mx-auto px-4">
          <div className="flex overflow-x-auto gap-0 py-1">
            {tabs.map((t, i) => (
              <button key={i} onClick={() => setTab(i)}
                className={`flex-shrink-0 px-3 py-2 text-xs font-medium border-b-2 transition-colors ${tab === i ? "border-green-600 text-green-700" : "border-transparent text-gray-400"}`}>
                {t}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-2xl mx-auto px-4 pt-5">

        {tab === 0 && (
          <div className="space-y-4">
            <div className="bg-white rounded-2xl p-5 shadow-sm">
              <h2 className="font-bold text-gray-700 mb-4">📋 Informasi Laporan</h2>
              <div className="grid grid-cols-2 gap-3">
                <div><label className="text-xs text-gray-500 mb-1 block">Minggu ke-</label>{sel("minggu",["1","2","3","4","5"])}</div>
                <div><label className="text-xs text-gray-500 mb-1 block">Bulan</label>{sel("bulan",["Januari","Februari","Maret","April","Mei","Juni","Juli","Agustus","September","Oktober","November","Desember"])}</div>
                <div><label className="text-xs text-gray-500 mb-1 block">Tahun</label>{inp("tahun","2026")}</div>
                <div><label className="text-xs text-gray-500 mb-1 block">PIC / Pelapor</label>{inp("pic","Nama pelapor")}</div>
              </div>
            </div>
            <div className="bg-green-50 border border-green-200 rounded-2xl p-4">
              <p className="text-xs text-green-700 font-medium mb-2">💾 Cara Pakai</p>
              <div className="text-xs text-green-600 space-y-1">
                <p>1️⃣ Isi semua tab laporan sampai selesai</p>
                <p>2️⃣ Klik <b>"Simpan Laporan"</b> di tab Evaluasi</p>
                <p>3️⃣ Klik <b>"Download CSV"</b> → buka di Excel</p>
                <p>4️⃣ Atau klik <b>"Copy WA"</b> → paste ke grup WA tim</p>
              </div>
            </div>
          </div>
        )}

        {tab === 1 && (
          <div className="space-y-4">
            <div className="bg-white rounded-2xl p-5 shadow-sm">
              <h2 className="font-bold text-gray-700 mb-4">📩 Sumber Leads</h2>
              <div className="space-y-3">
                {[["leads_masuk","Total leads masuk (semua channel)"],["leads_wa","Dari WhatsApp"],["leads_ig","Dari Instagram"],["leads_tiktok","Dari TikTok"],["leads_google","Dari Google"],["leads_offline","Dari Offline / Lapangan"],["leads_agen","Dari Agen / Referral"]].map(([k,l]) => (
                  <div key={k} className="flex items-center gap-3">
                    <label className="text-sm text-gray-600 flex-1">{l}</label>
                    <div className="w-24">{inp(k,"0","number")}</div>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-white rounded-2xl p-5 shadow-sm">
              <h2 className="font-bold text-gray-700 mb-4">📊 Status Leads</h2>
              <div className="space-y-3">
                {[["leads_closing","✅ Closing / Bayar DP"],["leads_proses","🔄 Masih proses follow up"],["leads_tidak_respon","😶 Tidak merespons"],["leads_gagal","❌ Batal / tidak jadi"]].map(([k,l]) => (
                  <div key={k} className="flex items-center gap-3">
                    <label className="text-sm text-gray-600 flex-1">{l}</label>
                    <div className="w-24">{inp(k,"0","number")}</div>
                  </div>
                ))}
              </div>
              {totalLeads > 0 && (
                <div className="mt-4 bg-green-50 rounded-xl p-3 flex items-center justify-between">
                  <span className="text-sm text-green-700 font-medium">Tingkat Konversi</span>
                  <span className="text-xl font-bold text-green-700">{konversi}%</span>
                </div>
              )}
            </div>
          </div>
        )}

        {tab === 2 && (
          <div className="space-y-4">
            <div className="bg-white rounded-2xl p-5 shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-bold text-gray-700">📘 Meta Ads (FB/IG)</h2>
                <span className={`text-xs px-2 py-1 rounded-full font-medium ${statusColor[form.iklan_meta_status]}`}>{form.iklan_meta_status}</span>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {[["iklan_meta_spend","Budget terpakai (Rp)","number"],["iklan_meta_reach","Jangkauan (reach)","number"],["iklan_meta_leads","Leads dihasilkan","number"],["iklan_meta_ctr","CTR (%)","text"],["iklan_meta_cpl","Biaya per lead (Rp)","number"]].map(([k,l,t]) => (
                  <div key={k}><label className="text-xs text-gray-500 mb-1 block">{l}</label>{inp(k,"0",t)}</div>
                ))}
                <div><label className="text-xs text-gray-500 mb-1 block">Status</label>{sel("iklan_meta_status",["Jalan","Pause","Stop"])}</div>
              </div>
            </div>
            <div className="bg-white rounded-2xl p-5 shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-bold text-gray-700">🎵 TikTok Ads</h2>
                <span className={`text-xs px-2 py-1 rounded-full font-medium ${statusColor[form.iklan_tiktok_status]}`}>{form.iklan_tiktok_status}</span>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {[["iklan_tiktok_spend","Budget terpakai (Rp)","number"],["iklan_tiktok_views","Total views","number"],["iklan_tiktok_leads","Leads dihasilkan","number"]].map(([k,l,t]) => (
                  <div key={k}><label className="text-xs text-gray-500 mb-1 block">{l}</label>{inp(k,"0",t)}</div>
                ))}
                <div><label className="text-xs text-gray-500 mb-1 block">Status</label>{sel("iklan_tiktok_status",["Jalan","Pause","Stop"])}</div>
              </div>
            </div>
            <div className="bg-white rounded-2xl p-5 shadow-sm">
              <h2 className="font-bold text-gray-700 mb-4">🔍 Google Ads & Maps</h2>
              <div className="grid grid-cols-2 gap-3">
                {[["iklan_google_spend","Budget terpakai (Rp)","number"],["iklan_google_klik","Jumlah klik","number"],["iklan_google_leads","Leads dihasilkan","number"]].map(([k,l,t]) => (
                  <div key={k}><label className="text-xs text-gray-500 mb-1 block">{l}</label>{inp(k,"0",t)}</div>
                ))}
                <div><label className="text-xs text-gray-500 mb-1 block">Posisi Google</label>{sel("iklan_google_posisi",["#1","#2","#3","Halaman 1","Halaman 2","Belum dicek"])}</div>
              </div>
            </div>
          </div>
        )}

        {tab === 3 && (
          <div className="space-y-4">
            <div className="bg-white rounded-2xl p-5 shadow-sm">
              <h2 className="font-bold text-gray-700 mb-4">🎵 TikTok Organik</h2>
              <div className="grid grid-cols-2 gap-3">
                <div><label className="text-xs text-gray-500 mb-1 block">Video diposting</label>{inp("konten_tiktok_post","0","number")}</div>
                <div><label className="text-xs text-gray-500 mb-1 block">Total views</label>{inp("konten_tiktok_views","0","number")}</div>
                <div className="col-span-2"><label className="text-xs text-gray-500 mb-1 block">Konten terbaik minggu ini</label>{inp("konten_tiktok_best","Judul/tema konten...")}</div>
              </div>
            </div>
            <div className="bg-white rounded-2xl p-5 shadow-sm">
              <h2 className="font-bold text-gray-700 mb-4">📸 Instagram Organik</h2>
              <div className="grid grid-cols-2 gap-3">
                <div><label className="text-xs text-gray-500 mb-1 block">Post/Reels</label>{inp("konten_ig_post","0","number")}</div>
                <div><label className="text-xs text-gray-500 mb-1 block">Total reach</label>{inp("konten_ig_reach","0","number")}</div>
                <div className="col-span-2"><label className="text-xs text-gray-500 mb-1 block">Konten terbaik minggu ini</label>{inp("konten_ig_best","Judul/tema konten...")}</div>
              </div>
            </div>
            <div className="bg-white rounded-2xl p-5 shadow-sm">
              <h2 className="font-bold text-gray-700 mb-4">👥 Pertumbuhan Followers</h2>
              <div className="grid grid-cols-2 gap-3">
                <div><label className="text-xs text-gray-500 mb-1 block">Tambah followers IG</label>{inp("konten_followers_ig","0","number")}</div>
                <div><label className="text-xs text-gray-500 mb-1 block">Tambah followers TikTok</label>{inp("konten_followers_tiktok","0","number")}</div>
              </div>
            </div>
          </div>
        )}

        {tab === 4 && (
          <div className="bg-white rounded-2xl p-5 shadow-sm">
            <h2 className="font-bold text-gray-700 mb-4">🤝 Laporan Agen</h2>
            <div className="space-y-3">
              {[["agen_aktif","Total agen aktif saat ini","number"],["agen_baru","Agen baru bergabung minggu ini","number"],["agen_jamaah","Jamaah masuk dari agen minggu ini","number"]].map(([k,l,t]) => (
                <div key={k} className="flex items-center gap-3">
                  <label className="text-sm text-gray-600 flex-1">{l}</label>
                  <div className="w-24">{inp(k,"0",t)}</div>
                </div>
              ))}
              <div><label className="text-xs text-gray-500 mb-1 block">Agen terbaik minggu ini</label>{inp("agen_terbaik","Nama agen...")}</div>
            </div>
          </div>
        )}

        {tab === 5 && (
          <div className="bg-white rounded-2xl p-5 shadow-sm">
            <h2 className="font-bold text-gray-700 mb-4">🚶 Kegiatan Offline</h2>
            <div className="space-y-3">
              {[["offline_keliling","Keliling tabungan (kali)","number"],["offline_pengajian","Presentasi pengajian (kali)","number"],["offline_corporate","Keliling corporate (kali)","number"],["offline_alumni","Silaturahmi alumni (orang)","number"]].map(([k,l,t]) => (
                <div key={k} className="flex items-center gap-3">
                  <label className="text-sm text-gray-600 flex-1">{l}</label>
                  <div className="w-24">{inp(k,"0",t)}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === 6 && (
          <div className="bg-white rounded-2xl p-5 shadow-sm">
            <h2 className="font-bold text-gray-700 mb-4">🕌 Laporan Jamaah</h2>
            <div className="space-y-3">
              {[["jamaah_dp","Jamaah bayar DP minggu ini","number"],["jamaah_lunas","Jamaah lunas minggu ini","number"],["jamaah_total_bulan","Total jamaah terdaftar bulan ini","number"]].map(([k,l,t]) => (
                <div key={k} className="flex items-center gap-3">
                  <label className="text-sm text-gray-600 flex-1">{l}</label>
                  <div className="w-24">{inp(k,"0",t)}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === 7 && (
          <div className="space-y-4">
            <div className="bg-white rounded-2xl p-5 shadow-sm">
              <h2 className="font-bold text-gray-700 mb-4">📝 Evaluasi Mingguan</h2>
              <div className="space-y-4">
                <div><label className="text-xs text-gray-500 mb-1 block">🏆 Highlight / pencapaian terbaik</label>{txt("highlight","Contoh: Video TikTok viral 10rb views...")}</div>
                <div><label className="text-xs text-gray-500 mb-1 block">⚠️ Kendala yang dihadapi</label>{txt("kendala","Contoh: Iklan Meta CTR rendah...")}</div>
                <div><label className="text-xs text-gray-500 mb-1 block">📅 Rencana minggu depan</label>{txt("rencana","Contoh: Ganti kreatif iklan, boost video...")}</div>
              </div>
            </div>
            <div className="bg-white rounded-2xl p-5 shadow-sm">
              <h2 className="font-bold text-gray-700 mb-4">💰 Realisasi Budget</h2>
              <div className="grid grid-cols-2 gap-3">
                <div><label className="text-xs text-gray-500 mb-1 block">Terpakai minggu ini (Rp)</label>{inp("budget_terpakai","0","number")}</div>
                <div><label className="text-xs text-gray-500 mb-1 block">Sisa budget bulan ini (Rp)</label>{inp("budget_sisa","0","number")}</div>
              </div>
            </div>
            {saveMsg && <div className="bg-green-50 border border-green-200 rounded-xl p-3 text-center text-sm text-green-700 font-medium">{saveMsg}</div>}
            <button onClick={handleSave} className="w-full bg-green-600 text-white rounded-2xl py-4 font-bold text-base shadow-md">
              💾 Simpan Laporan & Lihat Opsi Export
            </button>
          </div>
        )}

        <div className="flex gap-3 mt-6">
          {tab > 0 && <button onClick={() => setTab(t => t-1)} className="flex-1 bg-white border border-gray-200 text-gray-600 rounded-xl py-3 text-sm font-medium">← Sebelumnya</button>}
          {tab < 7 && <button onClick={() => setTab(t => t+1)} className="flex-1 bg-green-600 text-white rounded-xl py-3 text-sm font-medium">Selanjutnya →</button>}
        </div>

        <div className="flex justify-center gap-1.5 mt-4">
          {tabs.map((_,i) => (
            <div key={i} onClick={() => setTab(i)}
              className={`h-1.5 rounded-full cursor-pointer transition-all ${tab===i?"w-6 bg-green-600":"w-1.5 bg-gray-200"}`} />
          ))}
        </div>
      </div>
    </div>
  );
}
