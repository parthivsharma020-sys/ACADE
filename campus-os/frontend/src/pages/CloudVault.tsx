import { useState } from "react";
import { Upload, Grid, List, FileText, Image, Star, Download, Trash2, FolderOpen } from "lucide-react";
import { mediaFiles as initialFiles } from "../store/demoData";
import type { MediaFile } from "../types";
import toast from "react-hot-toast";

const FOLDERS = ["All", "Academics", "Certificates", "Projects", "Events", "Sports", "Personal", "Notes", "Media"];

export default function CloudVault() {
  const [files, setFiles] = useState(initialFiles);
  const [folder, setFolder] = useState("All");
  const [viewGrid, setViewGrid] = useState(true);

  const filtered = folder === "All" ? files : files.filter(f => f.folder === folder);
  const totalSize = files.reduce((s, f) => s + f.size, 0);

  function toggleFav(id: string) { setFiles(prev => prev.map(f => f.id === id ? { ...f, favorite: !f.favorite } : f)); }
  function deleteFile(id: string) { setFiles(prev => prev.filter(f => f.id !== id)); toast("File deleted", { icon: "???" }); }

  function fmt(bytes: number) {
    if (bytes > 1e6) return `${(bytes/1e6).toFixed(1)} MB`;
    return `${(bytes/1e3).toFixed(0)} KB`;
  }

  return (
    <div className="fade-in-up" style={{ maxWidth: 1100 }}>
      <div className="flex items-center justify-between mb-6">
        <div><h2 style={{ fontSize: 20, fontWeight: 700, color: "#f1f5f9" }}>CampusVault</h2>
        <p style={{ fontSize: 13, color: "#64748b" }}>Secure cloud storage � Amazon S3 � {files.length} files � {fmt(totalSize)} used</p></div>
        <div className="flex gap-2">
          <button onClick={() => setViewGrid(!viewGrid)} className="btn-secondary" style={{ padding: "6px 10px" }}>{viewGrid ? <List size={14} /> : <Grid size={14} />}</button>
          <label className="btn-primary flex items-center gap-2 cursor-pointer" style={{ padding: "8px 14px", fontSize: 13 }}>
            <Upload size={13} /> Upload File
            <input type="file" style={{ display: "none" }} onChange={e => { if (e.target.files?.[0]) { const f = e.target.files[0]; setFiles(prev => [...prev, { id: `mf${Date.now()}`, name: f.name, type: f.type.includes("image") ? "image" : "pdf", size: f.size, folder: "Personal", uploadedAt: new Date().toISOString().slice(0,10), tags: [], favorite: false }]); toast.success(`${f.name} uploaded!`); }}} />
          </label>
        </div>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "180px 1fr", gap: 16 }}>
        <div className="stat-card" style={{ padding: 12 }}>
          <div style={{ fontSize: 11, fontWeight: 700, color: "#64748b", marginBottom: 8 }}>FOLDERS</div>
          {FOLDERS.map(f => (
            <button key={f} onClick={() => setFolder(f)} className={`sidebar-link ${folder === f ? "active" : ""}`} style={{ width: "100%", marginBottom: 2, fontSize: 12 }}>
              <FolderOpen size={12} />{f}
              <span style={{ marginLeft: "auto", fontSize: 10, color: "#475569" }}>{f === "All" ? files.length : files.filter(x => x.folder === f).length}</span>
            </button>
          ))}
          <div className="mt-4">
            <div style={{ fontSize: 10, color: "#64748b", marginBottom: 4 }}>Storage Used</div>
            <div className="progress-bar"><div className="progress-fill" style={{ width: "23%" }} /></div>
            <div style={{ fontSize: 10, color: "#475569", marginTop: 4 }}>{fmt(totalSize)} of 5 GB</div>
          </div>
        </div>
        <div>
          {viewGrid ? (
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 12 }}>
              {filtered.map(f => (
                <div key={f.id} className="stat-card glass-hover" style={{ padding: 14 }}>
                  <div className="flex items-center justify-between mb-3">
                    <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: f.type === "image" ? "rgba(6,182,212,0.15)" : "rgba(239,68,68,0.15)", fontSize: 20 }}>
                      {f.type === "image" ? "???" : "??"}
                    </div>
                    <button onClick={() => toggleFav(f.id)}><Star size={13} style={{ color: f.favorite ? "#f59e0b" : "#475569", fill: f.favorite ? "#f59e0b" : "none" }} /></button>
                  </div>
                  <div style={{ fontSize: 12, fontWeight: 600, color: "#f1f5f9", marginBottom: 2, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{f.name}</div>
                  <div style={{ fontSize: 10, color: "#64748b" }}>{f.folder} � {fmt(f.size)}</div>
                  <div className="flex gap-1 mt-2">{f.tags.map(t => <span key={t} className="badge badge-violet" style={{ fontSize: 9 }}>{t}</span>)}</div>
                  <div className="flex gap-1 mt-3">
                    <button className="btn-secondary flex-1" style={{ fontSize: 10, padding: "4px 0" }}><Download size={10} /></button>
                    <button onClick={() => deleteFile(f.id)} className="btn-secondary flex-1" style={{ fontSize: 10, padding: "4px 0" }}><Trash2 size={10} /></button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="stat-card">
              {filtered.map(f => (
                <div key={f.id} className="flex items-center gap-3 p-3 rounded-xl mb-2" style={{ background: "rgba(255,255,255,0.02)" }}>
                  <span style={{ fontSize: 18 }}>{f.type === "image" ? "???" : "??"}</span>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 12, fontWeight: 600, color: "#f1f5f9" }}>{f.name}</div>
                    <div style={{ fontSize: 11, color: "#64748b" }}>{f.folder} � {f.uploadedAt} � {fmt(f.size)}</div>
                  </div>
                  <button onClick={() => toggleFav(f.id)}><Star size={12} style={{ color: f.favorite ? "#f59e0b" : "#475569", fill: f.favorite ? "#f59e0b" : "none" }} /></button>
                  <button onClick={() => deleteFile(f.id)} style={{ color: "#475569" }}><Trash2 size={12} /></button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
