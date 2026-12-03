import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import {
  Battery,
  Lightbulb,
  ToggleLeft,
  ToggleRight,
  PlayCircle,
  ChevronRight,
  Cpu,
  BrainCircuit,
  Boxes,
  Sparkles,
} from "lucide-react";
import "./style.css";

const accounts = [
  { email: "admin@roiot.com", password: "admin123", name: "Admin RoIoT", role: "admin" },
  { email: "siswa@roiot.com", password: "siswa123", name: "Siswa RoIoT", role: "siswa" },
];

const initialVideos = {
  resistor: "",
  transistor: "",
  capacitor: "",
  battery: "",
  multimeter: "",
};

const defaultLessons = {
  resistor: {
    title: "Resistor",
    emoji: "Ω",
    img: "https://upload.wikimedia.org/wikipedia/commons/e/e6/Resistor.jpg",
    desc: "Resistor adalah komponen untuk membatasi arus listrik. Pada LED, resistor dipakai supaya LED tidak rusak.",
    points: [
      "Jenis: carbon film, metal film, variable resistor/potensiometer",
      "Satuan: Ohm (Ω), kilo ohm (kΩ), mega ohm (MΩ)",
      "Dibaca dengan gelang warna atau diukur memakai multimeter",
    ],
    videoKey: "resistor",
  },
  transistor: {
    title: "Transistor",
    emoji: "T",
    img: "https://upload.wikimedia.org/wikipedia/commons/4/4d/Transistor_photo.JPG",
    desc: "Transistor bisa dipakai sebagai saklar elektronik. Kaki utama transistor: Basis, Kolektor, Emitor.",
    points: [
      "NPN dan PNP",
      "Arus kecil di basis dapat mengendalikan arus lebih besar",
      "Dipakai untuk driver motor, relay, dan LED otomatis",
    ],
    videoKey: "transistor",
  },
  capacitor: {
    title: "Kapasitor",
    emoji: "C",
    img: "https://upload.wikimedia.org/wikipedia/commons/7/76/Capacitors_%287189597135%29.jpg",
    desc: "Kapasitor menyimpan muatan listrik sementara. Sering dipakai untuk filter, delay, dan penstabil tegangan.",
    points: ["Satuan: Farad, µF, nF, pF", "Elco punya polaritas + dan -", "Kode 104 berarti 100 nF"],
    videoKey: "capacitor",
  },
  battery: {
    title: "Daya Baterai",
    emoji: "🔋",
    img: "https://upload.wikimedia.org/wikipedia/commons/9/9e/9_volt_battery.jpg",
    desc: "Baterai memberi tegangan DC. Semakin besar beban, baterai semakin cepat habis.",
    points: ["Tegangan umum: 1.5V, 3.7V, 5V, 9V, 12V", "Daya dihitung P = V × I", "Kapasitas sering ditulis mAh"],
    videoKey: "battery",
  },
  multimeter: {
    title: "Multimeter",
    emoji: "M",
    img: "https://upload.wikimedia.org/wikipedia/commons/8/82/Multimeter_METEX_M-3800.jpg",
    desc: "Multimeter dipakai untuk mengukur tegangan, arus, hambatan, dan cek koneksi.",
    points: ["Mode V untuk tegangan", "Mode Ω untuk resistor", "Probe merah ke positif, hitam ke negatif/ground"],
    videoKey: "multimeter",
  },
};

const colors = { hitam: 0, coklat: 1, merah: 2, oranye: 3, kuning: 4, hijau: 5, biru: 6, ungu: 7, abu: 8, putih: 9 };
const colorHex = { hitam: "#111", coklat: "#8B4513", merah: "#ef4444", oranye: "#f97316", kuning: "#facc15", hijau: "#22c55e", biru: "#3b82f6", ungu: "#8b5cf6", abu: "#94a3b8", putih: "#f8fafc" };

const techExamples = [
  {
    title: "Rumah Pintar",
    img: "https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&w=900&q=80",
    text: "Lampu, pintu, kamera, dan sensor bisa saling terhubung supaya rumah lebih aman dan hemat energi.",
  },
  {
    title: "Pertanian Cerdas",
    img: "https://images.unsplash.com/photo-1625246333195-78d9c38ad449?auto=format&fit=crop&w=900&q=80",
    text: "Sensor tanah dan cuaca membantu petani tahu kapan tanaman perlu air, pupuk, atau perlindungan.",
  },
  {
    title: "Robot dan Otomasi",
    img: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=900&q=80",
    text: "Robot dapat membantu pekerjaan berulang, berbahaya, atau membutuhkan ketelitian tinggi.",
  },
  {
    title: "AI di Kehidupan Sehari-hari",
    img: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=900&q=80",
    text: "AI membantu mengenali gambar, memahami suara, membuat rekomendasi, dan membaca pola data.",
  },
  {
    title: "Desain dan 3D Printing",
    img: "https://images.unsplash.com/photo-1611505908502-5b67e53e3a76?auto=format&fit=crop&w=900&q=80",
    text: "Ide dapat digambar sebagai model 3D, lalu dicetak menjadi casing, komponen, atau prototipe produk.",
  },
  {
    title: "Kota Cerdas",
    img: "https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=900&q=80",
    text: "Teknologi membantu memantau lampu jalan, kualitas udara, transportasi, air, dan keamanan kota.",
  },
];

const imaginationTopics = [
  {
    icon: <Sparkles />,
    title: "Apa itu teknologi?",
    text: "Teknologi adalah cara manusia memakai pengetahuan, alat, dan kreativitas untuk menyelesaikan masalah. Teknologi tidak selalu harus rumit. Pensil, roda, listrik, internet, robot, aplikasi, dan mesin cetak 3D semuanya lahir dari pertanyaan sederhana: bagaimana hidup bisa dibuat lebih mudah, aman, cepat, sehat, atau menyenangkan?",
  },
  {
    icon: <Cpu />,
    title: "Apa itu IoT?",
    text: "IoT atau Internet of Things adalah konsep ketika benda fisik diberi sensor, program, dan koneksi internet sehingga bisa mengirim data atau menerima perintah. Contohnya tempat sampah yang memberi tahu saat penuh, kebun yang menyiram otomatis, atau alat pemantau suhu ruangan dari HP.",
  },
  {
    icon: <BrainCircuit />,
    title: "Apa itu AI?",
    text: "AI atau Artificial Intelligence adalah teknologi yang membuat komputer bisa mengenali pola dan membantu mengambil keputusan. AI dapat membaca gambar, memahami suara, mengelompokkan data sensor, memberi saran, bahkan membantu siswa merancang ide proyek yang lebih matang.",
  },
  {
    icon: <Boxes />,
    title: "Apa itu 3D modeling?",
    text: "3D modeling adalah proses membuat bentuk tiga dimensi di komputer. Model ini bisa dipakai untuk desain karakter, produk, alat bantu belajar, casing IoT, atau komponen yang nanti dicetak memakai 3D printer. Di sini imajinasi berubah menjadi bentuk yang bisa dilihat dan diuji.",
  },
];

function youtubeId(url) {
  try {
    let u = new URL(url);
    if (u.hostname.includes("youtu.be")) return u.pathname.slice(1);
    if (u.searchParams.get("v")) return u.searchParams.get("v");
    let m = url.match(/embed\/([^?]+)/);
    return m ? m[1] : "";
  } catch {
    return "";
  }
}

function App() {
  const [page, setPage] = useState("home");
  const [currentUser, setCurrentUser] = useState(null);
  const [admin, setAdmin] = useState(false);
  const [lessons, setLessons] = useState(defaultLessons);
  const [videos, setVideos] = useState(initialVideos);
  const [selected, setSelected] = useState("resistor");

  const [band1, setBand1] = useState("merah");
  const [band2, setBand2] = useState("ungu");
  const [mult, setMult] = useState("coklat");

  const [r, setR] = useState(220);
  const [v, setV] = useState(9);
  const [sw, setSw] = useState(true);
  const [wires, setWires] = useState({ a: false, b: false, c: false, d: false });

  const [quizPassed, setQuizPassed] = useState(false);
  const [examPassed, setExamPassed] = useState(false);
  const [quizScore, setQuizScore] = useState(0);
  const [examScore, setExamScore] = useState(0);
  const [dreamProject, setDreamProject] = useState({
    name: "",
    problem: "",
    users: "",
    technology: "",
    process: "",
    reason: "",
  });
  const [level0Saved, setLevel0Saved] = useState(false);

  const totalScore = Math.round((quizScore + examScore) / 2);
  const levelPassed = totalScore >= 75;
  const level0Filled = Object.values(dreamProject).filter((item) => item.trim()).length;

  const Rval = (colors[band1] * 10 + colors[band2]) * Math.pow(10, colors[mult]);
  const current = sw ? Math.max(v - 2, 0) / r : 0;
  const power = current * v;
  const brightness = Math.min(1, current / 0.04);
  const complete = Object.values(wires).every(Boolean);

  const isAdmin = currentUser?.role === "admin";

  function nav(p) {
    setPage(p);
    window.scrollTo(0, 0);
  }

  function updateLesson(key, field, value) {
    setLessons({
      ...lessons,
      [key]: {
        ...lessons[key],
        [field]: value,
      },
    });
  }

  function updateLessonPoints(key, value) {
    setLessons({
      ...lessons,
      [key]: {
        ...lessons[key],
        points: value.split("\n").filter((item) => item.trim() !== ""),
      },
    });
  }

  function logout() {
    setCurrentUser(null);
    setAdmin(false);
    nav("home");
  }

  return (
    <div>
      <header>
        <div className="brand">
          <div className="logo">R</div>
          <div>
            <b>RoIoT Academy</b>
            <span>{currentUser ? `${currentUser.name} • ${currentUser.role}` : "Belum login"}</span>
          </div>
        </div>

        <nav>
          <button onClick={() => nav("home")}>Home</button>
          <button onClick={() => nav("level0")}>Level 0</button>
          <button onClick={() => nav("components")}>Komponen</button>
          <button onClick={() => nav("sim")}>Simulasi LED</button>
          <button onClick={() => nav("quiz")}>Quiz</button>
          <button onClick={() => nav("exam")}>Uji Akhir</button>
          {!currentUser && <button onClick={() => nav("login")}>Login</button>}
          {isAdmin && <button onClick={() => setAdmin(!admin)}>{admin ? "Mode Siswa" : "Mode Admin"}</button>}
          {currentUser && <button onClick={logout}>Logout</button>}
        </nav>
      </header>

      <main>
        {page === "login" && <LoginPage setCurrentUser={setCurrentUser} nav={nav} />}

        {page === "home" && (
          <section className="hero">
            <div>
              <p className="pill">RoIoT Academy</p>
              <h1>Level 1: Elektronika Dasar Interaktif</h1>
              <p>
                Belajar resistor, transistor, kapasitor, baterai, multimeter, AC/DC, arus, daya,
                lalu praktik menyusun rangkaian LED dengan kabel virtual.
              </p>

              <div className="actions">
                <button onClick={() => nav("components")}>
                  Mulai belajar <ChevronRight size={16} />
                </button>
                <button className="ghost" onClick={() => nav("level0")}>Imajinasi dulu</button>
                <button className="ghost" onClick={() => nav("sim")}>Coba simulasi</button>
                {!currentUser && <button className="ghost" onClick={() => nav("login")}>Login akun</button>}
              </div>

              <div className="meter progress-card">
                <b>Progress Level 1</b>
                <p>Level 0 Imajinasi: {level0Saved ? "Selesai" : `${level0Filled}/6 terisi`}</p>
                <p>Nilai Quiz: {quizScore}%</p>
                <p>Nilai Uji Rangkaian: {examScore}%</p>
                <p>Total Nilai: {totalScore}%</p>

                <div className="progress">
                  <div style={{ width: `${totalScore}%` }}></div>
                </div>

                {levelPassed ? (
                  <h3>🎉 Selamat! Kamu Lulus Level 1. Level 2 Terbuka.</h3>
                ) : (
                  <h3>Belum lulus. Minimal total nilai 75%.</h3>
                )}

                <small>
                  Status: Quiz {quizPassed ? "✅ Lulus" : "❌ Belum"} • Uji Akhir {examPassed ? "✅ Lulus" : "❌ Belum"}
                </small>
              </div>
            </div>

            <div className="board">
              <Battery />
              <span className="wire"></span>
              <ToggleRight />
              <span className="wire"></span>
              <div className="res">Ω</div>
              <span className="wire"></span>
              <Lightbulb className="glow" />
            </div>
          </section>
        )}

        {page === "level0" && (
          <LevelZeroPage
            dreamProject={dreamProject}
            setDreamProject={setDreamProject}
            saved={level0Saved}
            setSaved={setLevel0Saved}
            filled={level0Filled}
            nav={nav}
          />
        )}

        {page === "components" && (
          <section>
            <h2>Pilih Komponen</h2>
            <p className="muted">
              Saat komponen ditekan, siswa masuk ke halaman materi, gambar, video YouTube, cara baca, dan latihan.
            </p>

            <div className="grid">
              {Object.entries(lessons).map(([k, l]) => (
                <button
                  className={"card " + (selected === k ? "active" : "")}
                  onClick={() => {
                    setSelected(k);
                    nav("detail");
                  }}
                  key={k}
                >
                  <span className="big">{l.emoji}</span>
                  <b>{l.title}</b>
                  <small>{l.desc}</small>
                </button>
              ))}
            </div>
          </section>
        )}

        {page === "detail" && (
          <Lesson
            lessonKey={selected}
            l={lessons[selected]}
            video={videos[lessons[selected].videoKey]}
            admin={admin && isAdmin}
            setVideo={(val) => setVideos({ ...videos, [lessons[selected].videoKey]: val })}
            updateLesson={updateLesson}
            updateLessonPoints={updateLessonPoints}
            Rval={Rval}
            band1={band1}
            band2={band2}
            mult={mult}
            setBand1={setBand1}
            setBand2={setBand2}
            setMult={setMult}
            onBack={() => nav("components")}
          />
        )}

        {page === "sim" && (
          <section>
            <h2>Simulasi Merangkai LED</h2>
            <p className="muted">
              Klik sambungan kabel sampai semua terhubung. Setelah itu ubah resistor, saklar, dan tegangan baterai.
            </p>

            <div className="simwrap">
              <div className="circuit">
                <Node icon={<Battery />} label="Baterai +" />
                <Wire ok={wires.a} onClick={() => setWires({ ...wires, a: !wires.a })} />
                <Node icon={sw ? <ToggleRight /> : <ToggleLeft />} label="Saklar" />
                <Wire ok={wires.b} onClick={() => setWires({ ...wires, b: !wires.b })} />
                <Node icon={<b>Ω</b>} label={r + " Ω"} />
                <Wire ok={wires.c} onClick={() => setWires({ ...wires, c: !wires.c })} />

                <div
                  className="led"
                  style={{
                    opacity: complete && sw ? 0.25 + brightness : 0.25,
                    boxShadow: complete && sw ? `0 0 ${Math.round(50 * brightness)}px #fde047` : "none",
                  }}
                >
                  <Lightbulb />
                </div>

                <Wire ok={wires.d} onClick={() => setWires({ ...wires, d: !wires.d })} />
                <Node icon={<Battery />} label="Baterai -" />
              </div>

              <div className="panel">
                <label>Resistor: {r} Ω</label>
                <input type="range" min="100" max="2000" value={r} onChange={(e) => setR(+e.target.value)} />

                <label>Baterai: {v} V</label>
                <input type="range" min="3" max="12" value={v} onChange={(e) => setV(+e.target.value)} />

                <button onClick={() => setSw(!sw)}>{sw ? "Matikan saklar" : "Nyalakan saklar"}</button>

                <div className="meter">
                  <b>Status</b>
                  <p>{complete ? (sw ? "✅ Rangkaian benar, LED menyala" : "Rangkaian benar, saklar OFF") : "❌ Kabel belum lengkap"}</p>
                  <p>Arus: {(current * 1000).toFixed(1)} mA</p>
                  <p>Daya: {power.toFixed(3)} Watt</p>
                  <p>LED: {brightness > 0.75 ? "Sangat terang" : brightness > 0.35 ? "Normal" : "Redup / mati"}</p>
                </div>
              </div>
            </div>
          </section>
        )}

        {page === "quiz" && (
          <QuizPage
            setQuizPassed={setQuizPassed}
            setQuizScore={setQuizScore}
          />
        )}

        {page === "exam" && (
          <ExamPage
            setExamPassed={setExamPassed}
            setExamScore={setExamScore}
          />
        )}
      </main>
    </div>
  );
}

function LevelZeroPage({ dreamProject, setDreamProject, saved, setSaved, filled, nav }) {
  const fields = [
    ["name", "Nama mimpi proyek", "Contoh: Helm pintar untuk keselamatan pengendara"],
    ["problem", "Masalah yang ingin diselesaikan", "Ceritakan masalah di rumah, sekolah, desa, kota, atau lingkungan."],
    ["users", "Siapa yang akan terbantu?", "Contoh: siswa, guru, petani, orang tua, UMKM, teman sekelas."],
    ["technology", "Teknologi yang dibayangkan", "Boleh menulis IoT, AI, robot, aplikasi, 3D printing, sensor, kamera, atau ide bebas."],
    ["process", "Bayangan proses pembuatan", "Tulis langkah kasar: menggambar ide, mencari alat, membuat desain, mencoba, memperbaiki."],
    ["reason", "Kenapa proyek ini penting?", "Tulis alasan pribadi kenapa kamu ingin proyek ini menjadi nyata."],
  ];

  function updateField(key, value) {
    setDreamProject({ ...dreamProject, [key]: value });
    setSaved(false);
  }

  return (
    <section className="level-zero">
      <div className="level0-hero">
        <div>
          <p className="pill">Level 0: Imajinasi Teknologi</p>
          <h1>Sebelum belajar komponen, bayangkan dulu dunia yang ingin kamu buat.</h1>
          <p>
            Di level ini siswa belum diminta menghafal istilah teknis. Mereka diajak melihat contoh
            teknologi, memahami gambaran besar IoT, AI, dan 3D modeling, lalu menulis mimpi proyek
            yang ingin dibuat suatu hari nanti.
          </p>
          <div className="actions">
            <button onClick={() => document.getElementById("dream-table")?.scrollIntoView({ behavior: "smooth" })}>
              Tulis mimpi proyek <ChevronRight size={16} />
            </button>
            <button className="ghost" onClick={() => nav("components")}>Lanjut Level 1</button>
          </div>
        </div>

        <div className="level0-photo-stack">
          <img src="https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=900&q=80" alt="Papan elektronik" />
          <img src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=900&q=80" alt="Belajar teknologi" />
        </div>
      </div>

      <div className="section-heading">
        <h2>Contoh Teknologi di Sekitar Kita</h2>
        <p className="muted">Lihat gambar dulu. Dari gambar, siswa boleh menebak: alat ini membantu siapa dan menyelesaikan masalah apa?</p>
      </div>

      <div className="tech-gallery">
        {techExamples.map((item) => (
          <article className="tech-card" key={item.title}>
            <img src={item.img} alt={item.title} />
            <div>
              <b>{item.title}</b>
              <p>{item.text}</p>
            </div>
          </article>
        ))}
      </div>

      <div className="video-row">
        <div className="video-panel">
          <div className="video">
            <iframe src="https://www.youtube.com/embed/6mBO2vqLv38" title="Video pengantar teknologi" allowFullScreen />
          </div>
          <h3>Video 1: Teknologi dan masa depan</h3>
          <p className="muted">Siswa mengamati bagaimana teknologi mengubah cara manusia belajar, bekerja, dan menyelesaikan masalah.</p>
        </div>

        <div className="video-panel">
          <div className="video">
            <iframe src="https://www.youtube.com/embed/QSIPNhOiMoE" title="Video pengantar IoT" allowFullScreen />
          </div>
          <h3>Video 2: Benda yang saling terhubung</h3>
          <p className="muted">Siswa melihat ide dasar bahwa benda di sekitar kita bisa diberi sensor, koneksi, dan kecerdasan.</p>
        </div>
      </div>

      <div className="concept-grid">
        {imaginationTopics.map((item) => (
          <article className="concept-card" key={item.title}>
            <div className="concept-icon">{item.icon}</div>
            <h3>{item.title}</h3>
            <p>{item.text}</p>
          </article>
        ))}
      </div>

      <div className="dream-wrap" id="dream-table">
        <div>
          <p className="pill">Tabel Mimpi Proyek</p>
          <h2>Tulis proyek yang kamu impikan</h2>
          <p className="muted">
            Tidak harus benar secara teknis. Di Level 0, jawaban terbaik adalah jawaban yang jujur,
            berani, dan punya alasan. Setelah belajar Level 1, 2, 3, dan seterusnya, ide ini bisa
            diperbaiki sedikit demi sedikit.
          </p>
        </div>

        <div className="dream-table">
          {fields.map(([key, label, placeholder]) => (
            <label key={key}>
              <span>{label}</span>
              <textarea
                rows={key === "process" ? 5 : 3}
                value={dreamProject[key]}
                placeholder={placeholder}
                onChange={(e) => updateField(key, e.target.value)}
              />
            </label>
          ))}
        </div>

        <div className="meter progress-card">
          <b>Progress Level 0: {filled}/6 bagian terisi</b>
          <div className="progress">
            <div style={{ width: `${Math.round((filled / 6) * 100)}%` }}></div>
          </div>
          {saved ? <h3>Mimpi proyek tersimpan. Sekarang siap masuk Level 1.</h3> : <p>Isi semua bagian, lalu simpan refleksi awal.</p>}
        </div>

        <div className="actions">
          <button onClick={() => setSaved(filled === 6)}>{filled === 6 ? "Simpan Level 0" : "Lengkapi dulu"}</button>
          <button className="ghost" onClick={() => nav("components")}>Masuk Level 1</button>
        </div>
      </div>
    </section>
  );
}

function LoginPage({ setCurrentUser, nav }) {
  const [email, setEmail] = useState("admin@roiot.com");
  const [password, setPassword] = useState("admin123");
  const [error, setError] = useState("");

  function login() {
    const found = accounts.find((a) => a.email === email && a.password === password);
    if (!found) {
      setError("Email atau password salah.");
      return;
    }
    setCurrentUser(found);
    setError("");
    nav("home");
  }

  return (
    <section>
      <h2>Login Akun RoIoT</h2>
      <p className="muted">Gunakan akun admin untuk mengedit materi, gambar, dan video.</p>

      <div className="lesson">
        <div className="admin">
          <b>Email</b>
          <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="email" />

          <b>Password</b>
          <input value={password} onChange={(e) => setPassword(e.target.value)} placeholder="password" type="password" />

          {error && <p style={{ color: "#b91c1c", fontWeight: 800 }}>{error}</p>}
          <button onClick={login}>Login</button>
        </div>

        <div className="panel">
          <h3>Akun Demo</h3>
          <p><b>Admin:</b> admin@roiot.com / admin123</p>
          <p><b>Siswa:</b> siswa@roiot.com / siswa123</p>
          <p className="muted">Admin bisa menyalakan Mode Admin setelah login.</p>
        </div>
      </div>
    </section>
  );
}

function Lesson({
  lessonKey,
  l,
  video,
  admin,
  setVideo,
  updateLesson,
  updateLessonPoints,
  Rval,
  band1,
  band2,
  mult,
  setBand1,
  setBand2,
  setMult,
  onBack,
}) {
  const id = youtubeId(video);

  return (
    <section>
      <button className="back" onClick={onBack}>← kembali</button>

      <div className="lesson">
        <div>
          <h2>{l.emoji} {l.title}</h2>
          <p>{l.desc}</p>

          <ul>
            {l.points.map((x) => <li key={x}>{x}</li>)}
          </ul>

          {admin && (
            <div className="admin">
              <h3>Panel Admin Materi</h3>

              <b>Judul Materi</b>
              <input
                value={l.title}
                onChange={(e) => updateLesson(lessonKey, "title", e.target.value)}
              />

              <b>Deskripsi Materi</b>
              <textarea
                rows="4"
                value={l.desc}
                onChange={(e) => updateLesson(lessonKey, "desc", e.target.value)}
                style={{ width: "100%", padding: 12, borderRadius: 12, border: "1px solid #bae6fd", margin: "8px 0" }}
              />

              <b>Poin Materi</b>
              <textarea
                rows="5"
                value={l.points.join("\n")}
                onChange={(e) => updateLessonPoints(lessonKey, e.target.value)}
                style={{ width: "100%", padding: 12, borderRadius: 12, border: "1px solid #bae6fd", margin: "8px 0" }}
              />
              <small>Tulis satu poin per baris.</small>

              <hr />

              <b>Ganti Gambar Komponen</b>
              <input
                placeholder="Tempel URL gambar JPG / PNG / WEBP"
                value={l.img}
                onChange={(e) => updateLesson(lessonKey, "img", e.target.value)}
              />

              <hr />

              <b>Tambah/Ganti Video YouTube</b>
              <input
                placeholder="Tempel link YouTube di sini"
                value={video}
                onChange={(e) => setVideo(e.target.value)}
              />

              <small>Perubahan langsung tampil di halaman ini.</small>
            </div>
          )}

          <div className="video">
            {id ? (
              <iframe src={`https://www.youtube.com/embed/${id}`} title="video" allowFullScreen />
            ) : (
              <div>
                <PlayCircle size={54} />
                <b>Video belum ditambahkan</b>
                <span>Login admin lalu masukkan link YouTube.</span>
              </div>
            )}
          </div>
        </div>

        <img
          src={l.img}
          alt={l.title}
          onError={(e) => {
            e.currentTarget.src = "https://placehold.co/600x400?text=Gambar+Tidak+Ditemukan";
          }}
        />
      </div>

      {l.title.toLowerCase().includes("resistor") && (
        <div className="practice">
          <h3>Cara Membaca Nilai Resistor</h3>

          <div className="resistorpic">
            <span style={{ background: colorHex[band1] }}></span>
            <span style={{ background: colorHex[band2] }}></span>
            <span style={{ background: colorHex[mult] }}></span>
          </div>

          <div className="selects">
            {[
              ["Gelang 1", band1, setBand1],
              ["Gelang 2", band2, setBand2],
              ["Pengali", mult, setMult],
            ].map(([a, b, c]) => (
              <label key={a}>
                {a}
                <select value={b} onChange={(e) => c(e.target.value)}>
                  {Object.keys(colors).map((k) => <option key={k}>{k}</option>)}
                </select>
              </label>
            ))}
          </div>

          <div className="meter bigmeter">
            Multimeter membaca: <b>{Rval.toLocaleString("id-ID")} Ω</b>
          </div>
        </div>
      )}
    </section>
  );
}

function QuizPage({ setQuizPassed, setQuizScore }) {
  const questions = [
    {
      q: "Apa fungsi resistor?",
      options: ["Menyimpan listrik", "Membatasi arus listrik", "Menghasilkan cahaya", "Mengubah DC ke AC"],
      answer: "Membatasi arus listrik",
    },
    {
      q: "Satuan hambatan listrik adalah?",
      options: ["Volt", "Ampere", "Ohm", "Watt"],
      answer: "Ohm",
    },
    {
      q: "Alat untuk mengukur resistor adalah?",
      options: ["LED", "Multimeter", "Baterai", "Saklar"],
      answer: "Multimeter",
    },
    {
      q: "Jika resistor diperbesar, LED akan?",
      options: ["Semakin terang", "Semakin redup", "Meledak", "Tidak berubah"],
      answer: "Semakin redup",
    },
  ];

  const [answers, setAnswers] = useState({});
  const [saved, setSaved] = useState(false);

  const correct = questions.reduce((total, item, index) => {
    return answers[index] === item.answer ? total + 1 : total;
  }, 0);

  const score = Math.round((correct / questions.length) * 100);
  const passed = score >= 75;

  function finishQuiz() {
    setQuizScore(score);
    setQuizPassed(passed);
    setSaved(true);
  }

  return (
    <section>
      <h2>Quiz Level 1</h2>
      <p className="muted">Jawab soal untuk mendapat nilai minimal 75%.</p>

      {questions.map((item, index) => (
        <div className="card" key={index}>
          <h3>{index + 1}. {item.q}</h3>

          <div className="actions">
            {item.options.map((opt) => (
              <button
                key={opt}
                className={answers[index] === opt ? "active" : "ghost"}
                onClick={() => {
                  setAnswers({ ...answers, [index]: opt });
                  setSaved(false);
                }}
              >
                {opt}
              </button>
            ))}
          </div>
        </div>
      ))}

      <div className="meter progress-card">
        <b>Nilai Quiz: {score}%</b>
        <p>Jawaban benar: {correct} / {questions.length}</p>

        <div className="progress">
          <div style={{ width: `${score}%` }}></div>
        </div>

        <h3>{passed ? "✅ Lulus Quiz" : "❌ Belum Lulus Quiz"}</h3>
        {saved && <p>Nilai quiz sudah disimpan.</p>}
      </div>

      <button onClick={finishQuiz}>Simpan Nilai Quiz</button>
    </section>
  );
}

function ExamPage({ setExamPassed, setExamScore }) {
  const correct = ["a", "b", "c", "d"];
  const [wires, setWires] = useState({ a: false, b: false, c: false, d: false });
  const [sw, setSw] = useState(false);
  const [savedScore, setSavedScore] = useState(null);

  const complete = correct.every((k) => wires[k]);
  const passed = complete && sw;
  const score = passed ? 100 : complete ? 70 : 30;

  function saveExam() {
    setExamScore(score);
    setExamPassed(score >= 75);
    setSavedScore(score);
  }

  return (
    <section>
      <h2>Uji Akhir Rangkaian</h2>
      <p className="muted">
        Tugas akhir: pasang semua kabel lalu nyalakan saklar. Jika benar, LED menyala dan Level 1 lulus.
      </p>

      <div className="simwrap">
        <div className="circuit">
          <Node icon={<Battery />} label="Baterai +" />
          <Wire ok={wires.a} onClick={() => setWires({ ...wires, a: !wires.a })} />

          <Node icon={sw ? <ToggleRight /> : <ToggleLeft />} label="Saklar" />
          <Wire ok={wires.b} onClick={() => setWires({ ...wires, b: !wires.b })} />

          <Node icon={<b>Ω</b>} label="220 Ω" />
          <Wire ok={wires.c} onClick={() => setWires({ ...wires, c: !wires.c })} />

          <div
            className="led"
            style={{
              opacity: passed ? 1 : 0.25,
              boxShadow: passed ? "0 0 55px #fde047" : "none",
            }}
          >
            <Lightbulb />
          </div>

          <Wire ok={wires.d} onClick={() => setWires({ ...wires, d: !wires.d })} />
          <Node icon={<Battery />} label="Baterai -" />
        </div>

        <div className="panel">
          <button onClick={() => setSw(!sw)}>
            {sw ? "Matikan saklar" : "Nyalakan saklar"}
          </button>

          <div className="meter progress-card">
            <b>Status Ujian</b>
            <p>{passed ? "✅ Rangkaian benar. LED menyala." : "❌ Belum lulus. Pasang kabel dan nyalakan saklar."}</p>
            <p>Nilai Uji Rangkaian: {score}%</p>

            <div className="progress">
              <div style={{ width: `${score}%` }}></div>
            </div>

            {savedScore !== null && (
              <h3>{savedScore >= 75 ? "🎉 Selamat! Uji Akhir Lulus." : "Coba lagi, nilai belum cukup."}</h3>
            )}
          </div>

          <button onClick={saveExam}>Simpan Hasil Uji Akhir</button>
        </div>
      </div>
    </section>
  );
}

function Node({ icon, label }) {
  return (
    <div className="node">
      {icon}
      <small>{label}</small>
    </div>
  );
}

function Wire({ ok, onClick }) {
  return (
    <button className={"wirebtn " + (ok ? "ok" : "")} onClick={onClick}>
      {ok ? "kabel terhubung" : "klik pasang kabel"}
    </button>
  );
}

createRoot(document.getElementById("root")).render(<App />);
