import { useState, useMemo } from "react";

/* ===== TaxMate AI – frontend (React, 1 file) =====
   Chạy: npm create vite@latest taxmate -- --template react
   Chép file này thành src/App.jsx rồi `npm run dev`. Không cần thư viện ngoài. */

const css = `
@import url('https://fonts.googleapis.com/css2?family=Lexend:wght@500;600;700&family=Be+Vietnam+Pro:wght@400;500;600&display=swap');
:root{--navy:#0b1f4d;--navy2:#07163a;--yellow:#ffd234;--card:#eef3fc;--line:#d6e2f5;--blue:#2f7bf0;--lb:#a9cdfa;--muted:#6b7a99;--ok:#dff0c8;--okt:#4a7d12;--warn:#ffe3a8;--warnt:#9a6200;--bad:#fdeeee;--badt:#a12a2a}
*{box-sizing:border-box}
body{margin:0;font-family:'Be Vietnam Pro',sans-serif;color:var(--navy);background:#fff}
h1,h2,h3,.brand{font-family:Lexend,sans-serif;margin:0}
button{font-family:inherit;cursor:pointer}
:focus-visible{outline:3px solid var(--blue);outline-offset:2px}
.brand{font-weight:700;font-size:26px}.brand b{color:var(--yellow)}
/* auth */
.auth{min-height:100vh;background:radial-gradient(ellipse at 30% 80%,#12306e,var(--navy2) 70%);display:grid;grid-template-columns:1fr 1fr;gap:40px;align-items:center;padding:48px 6vw;color:#fff}
.auth .hero h1{font-size:clamp(36px,5vw,64px);line-height:1.1;margin:80px 0 16px;text-align:center}
.auth .hero p{font-size:24px;text-align:center;margin:0}
.auth .box{background:#fff;color:var(--navy);border-radius:10px;padding:40px;max-width:540px;width:100%;justify-self:end}
.tabs{display:flex;gap:20px;margin-bottom:22px}
.tabs button{flex:1;padding:14px;border:0;border-radius:8px;background:#eceff5;font:600 16px Lexend}
.tabs button.on{background:var(--yellow)}
label{display:block;font-size:14px;font-weight:500;margin:12px 0 6px}
input,select,textarea{width:100%;padding:14px;border:1.5px solid var(--line);border-radius:8px;font:14px 'Be Vietnam Pro';color:var(--navy);background:#fff}
textarea{min-height:110px;resize:vertical}
.btn{display:inline-block;padding:14px 28px;border:2px solid var(--yellow);background:var(--yellow);border-radius:8px;font:600 16px Lexend;color:var(--navy)}
.btn.full{width:100%;margin-top:22px;padding:16px}
.btn.ghost{background:#fff;border-color:#4b5a86}
.link{background:none;border:0;color:var(--navy);text-decoration:underline;font-size:14px;padding:0}
.row{display:flex;justify-content:space-between;align-items:center;margin-top:18px}
/* app shell */
.shell{display:grid;grid-template-columns:230px 1fr;min-height:100vh}
.side{background:var(--navy);color:#fff;padding:20px 0}
.side .brand{padding:0 20px;font-size:24px}.side small{display:block;padding:2px 20px 28px;font-size:12px}
.side button{display:flex;gap:12px;align-items:center;width:100%;padding:16px 20px;background:none;border:0;border-left:4px solid transparent;color:#fff;font:500 16px Lexend;text-align:left}
.side button.on{border-left-color:var(--yellow);color:var(--yellow);background:rgba(255,255,255,.06)}
.main{padding:20px 28px 40px;min-width:0}
.top{display:flex;justify-content:space-between;align-items:center;font-size:14px;margin-bottom:18px}
.top .crumb b{font-family:Lexend}.top .crumb span{color:var(--blue);font-weight:600}
.user{display:flex;align-items:center;gap:12px;font-weight:600}
.avatar{width:40px;height:40px;border-radius:50%;background:var(--lb);display:grid;place-items:center;font:600 15px Lexend}
h1.pt{font-size:34px;margin:0 0 20px}
.grid4{display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:16px}
.stat{background:var(--card);border-radius:10px;padding:18px;min-height:110px;display:flex;flex-direction:column;justify-content:space-between}
.stat span{font-size:15px}.stat b{align-self:flex-end;font-family:Lexend;font-size:18px}
.panel{background:#fff;border:1.5px solid var(--line);border-radius:10px;padding:18px}
.panel h3{font-size:16px;margin-bottom:14px}
.grid3{display:grid;grid-template-columns:1.6fr 1fr 1.1fr;gap:16px;margin-top:12px}
.bars{display:flex;align-items:flex-end;gap:10px;height:190px;border-bottom:1px solid var(--line);padding-top:8px}
.bars div{flex:1;display:flex;gap:2px;align-items:flex-end;height:100%}
.bars i{flex:1;border-radius:2px 2px 0 0;background:var(--navy)}.bars i+i{background:var(--lb)}
.axis{display:flex;gap:10px}.axis span{flex:1;text-align:center;font-size:11px;color:var(--muted);padding-top:4px}
.legend{display:flex;gap:18px;font-size:13px;margin-top:10px}.legend u{display:inline-block;width:12px;height:12px;margin-right:6px;text-decoration:none;vertical-align:-1px}
.li{display:flex;justify-content:space-between;padding:12px 0;font-size:14px}
table{width:100%;border-collapse:collapse;font-size:14px}
th{background:#dde8f8;padding:12px;text-align:left;font-weight:600}
td{padding:12px;border-bottom:1px solid var(--line)}
.pill{padding:4px 14px;border-radius:99px;font-size:12px;font-weight:600;border:1px solid}
.pill.ok{background:var(--ok);color:var(--okt);border-color:var(--ok)}.pill.warn{background:var(--warn);color:var(--warnt);border-color:var(--warn)}
.pill.o1{color:#2e9a5e;border-color:#2e9a5e;background:#fff}.pill.o2{color:#d98a00;border-color:#d98a00;background:#fff}
.note{background:var(--card);border-radius:10px;padding:20px 28px;margin-top:16px;display:flex;gap:28px;align-items:center}
.note h2{text-decoration:underline;font-size:22px}
.cols2{display:grid;grid-template-columns:1fr 1fr;gap:16px;background:var(--card);padding:20px;border-radius:10px}
.cols2 h2{font-size:19px;margin-bottom:6px}
.m12{display:grid;grid-template-columns:repeat(6,1fr);gap:10px 14px}
.m12 label{font-size:13px;margin:0 0 4px}.m12 input{padding:10px}
.rev{display:grid;grid-template-columns:2fr 1fr;gap:16px;margin-top:16px}
.q{background:var(--card);border-radius:8px;padding:12px 14px;margin-bottom:6px;display:flex;justify-content:space-between;font-size:14px}.q small{display:block;color:var(--muted);font-size:11px}
.total{background:#e6efff;border:1.5px solid var(--lb);border-radius:10px;padding:18px 20px;font-weight:600}.total b{display:block;font:700 26px Lexend;margin-top:12px}
.drop{border:2px dashed var(--lb);background:#eaf2ff;border-radius:10px;padding:40px 20px;text-align:center;font:600 20px Lexend}
.drop small{display:block;font:12px 'Be Vietnam Pro';margin-top:16px}
.fields{display:grid;grid-template-columns:1fr 1fr;gap:8px 16px}.fields label{margin:4px 0 2px}
.cmp{display:grid;grid-template-columns:2fr 1fr;gap:18px;margin-top:16px}
.rec{border:1.5px solid var(--yellow);background:#fffbea;border-radius:10px;padding:22px}
.rec .big{font:700 40px Lexend;color:var(--yellow);margin:6px 0}
.rec ul{padding-left:18px;font-size:14px}
.chat{display:grid;grid-template-columns:230px 1fr;gap:16px}
.hist button{display:block;width:100%;text-align:left;background:none;border:0;padding:10px 0;font-size:14px}
.hist small{color:var(--muted);display:block}
.bubble{background:var(--card);border-radius:10px;padding:18px 22px;display:flex;justify-content:space-between;font-size:17px}
.ans{display:grid;grid-template-columns:1.3fr 1fr;gap:16px;margin-top:12px}
.guide{background:var(--card);border-radius:10px;padding:18px;font-size:14px}.guide p{margin:10px 0}
.warnbox{background:var(--bad);border-radius:10px;padding:14px 16px;font-size:13px;margin-top:12px}.warnbox b{color:var(--badt)}
.sug{display:flex;gap:12px;flex-wrap:wrap;margin-top:8px}.sug button{background:var(--card);border:0;border-radius:8px;padding:12px 16px;font-size:13px;flex:1;min-width:150px}
.send{display:flex;gap:10px;margin-top:16px;border:1.5px solid var(--lb);border-radius:10px;padding:10px}.send input{border:0}.send select{width:70px}
.toast{position:fixed;bottom:24px;right:24px;background:var(--navy);color:#fff;padding:14px 20px;border-radius:8px}
@media(max-width:900px){.auth,.grid3,.cmp,.rev,.ans,.chat,.cols2{grid-template-columns:1fr}.shell{grid-template-columns:70px 1fr}.side .brand,.side small,.side button span{display:none}.m12{grid-template-columns:repeat(3,1fr)}.auth .box{justify-self:stretch}}
@media(prefers-reduced-motion:no-preference){button{transition:background .15s}}
`;

const fmt = (n) => (n ? Math.round(n).toLocaleString("vi-VN") : "0");
const NAV = [
  ["overview", "Tổng quan", "▦"],
  ["profile", "Hồ sơ & thuế", "◔"],
  ["revenue", "Doanh thu", "▮"],
  ["invoice", "Quét hóa đơn", "▤"],
  ["compare", "So sánh thuế", "⚖"],
  ["chat", "Hỏi đáp luật thuế", "✉"],
];

/* ---------- Đăng nhập / Đăng ký ---------- */
function Auth({ onLogin }) {
  const [tab, setTab] = useState("login");
  const [show, setShow] = useState(false);
  const [f, setF] = useState({ shop: "", email: "", pw: "", pw2: "" });
  const [err, setErr] = useState("");
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const submit = () => {
    if (!f.email.includes("@")) return setErr("Email chưa hợp lệ.");
    if (f.pw.length < 6) return setErr("Mật khẩu cần ít nhất 6 ký tự.");
    if (tab === "register" && f.pw !== f.pw2) return setErr("Mật khẩu nhập lại chưa khớp.");
    onLogin(f.shop || "Tạp hóa Minh Anh");
  };
  return (
    <div className="auth">
      <div className="hero">
        <div className="brand">TaxMate <b>AI</b></div>
        <h1>Chọn đúng phương pháp tính thuế</h1>
        <p>cho hộ kinh doanh</p>
      </div>
      <div className="box">
        <div className="tabs">
          <button className={tab === "login" ? "on" : ""} onClick={() => { setTab("login"); setErr(""); }}>Đăng nhập</button>
          <button className={tab === "register" ? "on" : ""} onClick={() => { setTab("register"); setErr(""); }}>Đăng ký</button>
        </div>
        {tab === "register" && (<><label>Tên hộ kinh doanh</label><input placeholder="Nhập tên hộ kinh doanh của bạn" value={f.shop} onChange={set("shop")} /></>)}
        <label>Email{tab === "login" && "*"}</label>
        <input placeholder="Nhập email của bạn" value={f.email} onChange={set("email")} />
        <label>Mật khẩu{tab === "login" && "*"}</label>
        <div style={{ position: "relative" }}>
          <input type={show ? "text" : "password"} placeholder="Nhập mật khẩu của bạn" value={f.pw} onChange={set("pw")} />
          {tab === "login" && <button className="link" aria-label="Hiện mật khẩu" onClick={() => setShow(!show)} style={{ position: "absolute", right: 14, top: 14 }}>{show ? "Ẩn" : "Hiện"}</button>}
        </div>
        {tab === "register" && (<><label>Nhập lại mật khẩu</label><input type="password" placeholder="Nhập lại mật khẩu của bạn" value={f.pw2} onChange={set("pw2")} /></>)}
        {err && <p role="alert" style={{ color: "var(--badt)", fontSize: 13 }}>{err}</p>}
        <button className="btn full" onClick={submit}>{tab === "login" ? "Đăng nhập" : "Đăng ký"}</button>
        <div className="row">
          {tab === "login" ? (<><button className="link">Quên mật khẩu?</button><button className="link" onClick={() => setTab("register")}>Tạo tài khoản</button></>)
            : (<><button className="link">Tiếp tục với Google</button><button className="link" onClick={() => setTab("login")}>Đăng nhập</button></>)}
        </div>
      </div>
    </div>
  );
}

/* ---------- Tổng quan ---------- */
function Overview({ data }) {
  const { months, expenses } = data;
  const rev = months.reduce((a, b) => a + b, 0), exp = expenses.reduce((a, b) => a + b, 0);
  const max = Math.max(...months, ...expenses, 1);
  const demo = [78, 86, 95, 100, 116, 128, 127, 110, 100, 96, 102, 0];
  const empty = rev === 0;
  const stats = [["Doanh thu kỳ này", rev], ["Chi phí", exp], ["Lãi / Lỗ", rev - exp], ["Thuế dự kiến", data.tax]];
  return (
    <>
      <h1 className="pt">Tổng quan kinh doanh và thuế</h1>
      <div className="grid4">{stats.map(([l, v]) => <div className="stat" key={l}><span>{l}</span><b>{fmt(v)} VND</b></div>)}</div>
      {empty && <p style={{ fontSize: 14, margin: "14px 0 0" }}>Số liệu minh họa. Nhập doanh thu để xem số liệu thật.</p>}
      <div className="grid3">
        <div className="panel">
          <h3>Doanh thu và chi phí theo tháng</h3>
          <div className="bars">{months.map((m, i) => (
            <div key={i}><i style={{ height: `${empty ? demo[i] : (m / max) * 100}%` }} /><i style={{ height: `${empty ? demo[i] / 2 : (expenses[i] / max) * 100}%` }} /></div>))}</div>
          <div className="axis">{months.map((_, i) => <span key={i}>T{i + 1}</span>)}</div>
          <div className="legend"><span><u style={{ background: "var(--navy)" }} />Doanh thu (VND)</span><span><u style={{ background: "var(--lb)" }} />Chi phí (VND)</span></div>
        </div>
        <div className="panel"><h3>Hàng hóa bán chạy</h3>{["Mặt hàng 1", "Mặt hàng 2", "Mặt hàng 3", "Mặt hàng 4"].map((x) => <div className="li" key={x}><span>{x}</span><b>VND</b></div>)}</div>
        <div className="panel"><h3>Hóa đơn cần xử lý</h3>
          <table><thead><tr><th>Mã</th><th>Nhà cung cấp</th><th>Trạng thái</th></tr></thead>
            <tbody><tr><td>—</td><td>—</td><td><span className="pill o1">Chưa xử lý</span></td></tr><tr><td>—</td><td>—</td><td><span className="pill o2">Đang kiểm tra</span></td></tr></tbody></table>
        </div>
      </div>
      <div className="note"><h2>Cần lưu ý</h2><span>Kỳ kê khai tiếp theo: <b>Quý X/20XX</b></span></div>
    </>
  );
}

/* ---------- Hồ sơ & thuế ---------- */
function Profile({ toast }) {
  const [p, setP] = useState({});
  const set = (k) => (e) => setP({ ...p, [k]: e.target.value });
  const F = ({ k, label, ...r }) => <><label>{label}</label><input value={p[k] || ""} onChange={set(k)} {...r} /></>;
  return (
    <>
      <h1 className="pt">Hồ sơ hộ kinh doanh & hồ sơ thuế</h1>
      <div className="cols2">
        <div><h2>Hồ sơ hộ kinh doanh</h2>
          <F k="name" label="Tên hộ kinh doanh*" /><F k="mst" label="Mã số thuế*" /><F k="owner" label="Tên chủ hộ*" /><F k="addr" label="Địa chỉ kinh doanh*" />
          <F k="date" label="Ngày đăng ký kinh doanh*" type="date" />
          <label>Lĩnh vực kinh doanh*</label>
          <select value={p.field || ""} onChange={set("field")}><option value="">Chọn lĩnh vực kinh doanh</option><option>Bán lẻ hàng hóa</option><option>Dịch vụ</option><option>Ăn uống</option><option>Sản xuất</option></select>
        </div>
        <div><h2>Hồ sơ thuế</h2>
          <F k="year" label="Năm tính thuế*" /><label>Kỳ kê khai*</label>
          <select value={p.period || ""} onChange={set("period")}><option value="">Chọn kỳ kê khai</option><option>Theo quý</option><option>Theo tháng</option></select>
          <F k="job" label="Ngành nghề kinh doanh*" /><F k="prev" label="Tổng doanh thu các kỳ trước*" placeholder="VND" />
          <label>Phương pháp tính thuế*</label>
          <select value={p.method || ""} onChange={set("method")}><option value="">Chọn phương pháp tính thuế</option><option>Theo doanh thu</option><option>Theo thu nhập</option></select>
          <label>Thông tin điều chỉnh doanh thu</label><textarea placeholder="Nhập thông tin điều chỉnh doanh thu (nếu có)" value={p.adj || ""} onChange={set("adj")} />
        </div>
      </div>
      <div style={{ display: "flex", gap: 16, marginTop: 20 }}>
        <button className="btn" onClick={() => toast("Đã lưu hồ sơ")}>Lưu hồ sơ</button>
        <button className="btn ghost" onClick={() => setP({})}>Hủy</button>
      </div>
    </>
  );
}

/* ---------- Doanh thu ---------- */
function Revenue({ data, setData, toast }) {
  const [avg, setAvg] = useState("");
  const m = data.months, total = m.reduce((a, b) => a + b, 0);
  const setM = (i, v) => setData({ ...data, months: m.map((x, j) => (j === i ? Number(v.replace(/\D/g, "")) : x)) });
  const q = [0, 1, 2, 3].map((i) => m.slice(i * 3, i * 3 + 3).reduce((a, b) => a + b, 0));
  return (
    <>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
        <div><h1 className="pt" style={{ marginBottom: 12 }}>Doanh thu</h1><p style={{ color: "var(--muted)", fontSize: 14 }}>Nhập doanh thu ước tính để theo dõi hiệu quả kinh doanh</p></div>
        <div className="total">TỔNG DOANH THU CẢ NĂM ƯỚC TÍNH<b>{fmt(total)} VND</b></div>
      </div>
      <div className="rev">
        <div className="panel">
          <h3>Nhập doanh thu ước tính theo 12 tháng</h3>
          <div className="m12">{m.map((v, i) => <div key={i}><label>Tháng {i + 1}</label><input inputMode="numeric" value={v ? fmt(v) : ""} onChange={(e) => setM(i, e.target.value)} /></div>)}</div>
          <h3 style={{ margin: "22px 0 8px" }}>Nhập nhanh</h3>
          <label>Doanh thu trung bình mỗi tháng</label>
          <div style={{ display: "flex", gap: 12 }}>
            <input placeholder="đ" inputMode="numeric" value={avg} onChange={(e) => setAvg(e.target.value.replace(/\D/g, ""))} />
            <button className="btn ghost" style={{ whiteSpace: "nowrap", background: "#dde8f8", border: 0, fontSize: 14 }} onClick={() => setData({ ...data, months: Array(12).fill(Number(avg) || 0) })}>Áp dụng cho 12 tháng</button>
          </div>
          <small style={{ color: "var(--muted)" }}>Giá trị sẽ được áp dụng cho toàn bộ 12 tháng</small>
        </div>
        <div>
          <div className="panel"><h3>Tổng doanh thu theo quý</h3>{q.map((v, i) => <div className="q" key={i}><div><b>Quý {i + 1}</b><small>(Tháng {i * 3 + 1} – {i * 3 + 3})</small></div><b>{fmt(v)}</b></div>)}</div>
          <button className="btn full" onClick={() => toast("Đã lưu doanh thu")}>Lưu doanh thu</button>
        </div>
      </div>
    </>
  );
}

/* ---------- Quét hóa đơn ---------- */
function Invoice({ data, setData, toast }) {
  const keys = ["Mã hóa đơn", "Người mua", "Mã tra cứu", "Tiền hàng", "Tên hóa đơn", "Tiền thuế", "Người bán", "Tổng thanh toán"];
  const [vals, setVals] = useState({});
  const [rows, setRows] = useState([]);
  const [cat, setCat] = useState("");
  const [file, setFile] = useState("");
  const pick = (f) => {
    if (!f) return;
    setFile(f.name);
    // TODO: gọi API OCR thật; dữ liệu dưới đây chỉ là mẫu
    setRows([["Gạo ST25", "kg", 20, 28000], ["Dầu ăn", "chai", 12, 45000], ["Hàng không rõ nguồn", "cái", 3, 150000], ["Nước mắm", "chai", 10, 32000]]);
  };
  return (
    <>
      <h1 className="pt">Quét hóa đơn chi phí</h1>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1.2fr", gap: 16 }}>
        <label className="drop" style={{ margin: 0, cursor: "pointer" }} onDragOver={(e) => e.preventDefault()} onDrop={(e) => { e.preventDefault(); pick(e.dataTransfer.files[0]); }}>
          {file || <>Kéo & thả file hóa đơn vào đây<br />hoặc tải lên từ thiết bị</>}
          <small>Hỗ trợ: PDF, XML, PNG, JPG, DOC, DOCX</small>
          <input type="file" hidden accept=".pdf,.xml,.png,.jpg,.jpeg,.doc,.docx" onChange={(e) => pick(e.target.files[0])} />
        </label>
        <div className="panel"><h3>Thông tin trích xuất</h3>
          <div className="fields">{keys.map((k) => <div key={k}><label>{k}</label><input placeholder="Nhập hoặc chỉnh sửa" value={vals[k] || ""} onChange={(e) => setVals({ ...vals, [k]: e.target.value })} /></div>)}</div></div>
      </div>
      <h3 style={{ margin: "22px 0 10px" }}>Bảng thông tin chi phí</h3>
      <div className="panel" style={{ padding: 0, overflowX: "auto" }}>
        <table><thead><tr><th>#</th><th>Nội dung chi phí</th><th>Đơn vị tính</th><th>Số lượng</th><th>Đơn giá</th><th>Thành tiền</th><th>Kiểm tra</th></tr></thead>
          <tbody>{rows.length === 0 && <tr><td colSpan={7} style={{ textAlign: "center", color: "var(--muted)" }}>Tải hóa đơn lên để xem các dòng chi phí.</td></tr>}
            {rows.map(([n, u, q, p], i) => <tr key={i}><td>{i + 1}</td><td>{n}</td><td>{u}</td><td>{q}</td><td>{fmt(p)}</td><td>{fmt(q * p)}</td>
              <td><span className={`pill ${i === 2 ? "warn" : "ok"}`}>{i === 2 ? "Cần kiểm tra" : "Hợp lệ"}</span></td></tr>)}</tbody></table>
      </div>
      <div className="panel" style={{ display: "flex", gap: 16, alignItems: "center", marginTop: 20 }}>
        <b style={{ fontSize: 14 }}>Phân loại chi phí</b>
        <select style={{ maxWidth: 340 }} value={cat} onChange={(e) => setCat(e.target.value)}><option value="">Chọn danh mục chi phí</option><option>Nguyên vật liệu</option><option>Thuê mặt bằng</option><option>Điện nước</option><option>Nhân công</option></select>
        <button className="btn" style={{ marginLeft: "auto" }} disabled={!rows.length}
          onClick={() => { const t = rows.reduce((a, [, , q, p]) => a + q * p, 0); setData({ ...data, expenses: data.expenses.map((x, i) => (i === new Date().getMonth() ? x + t : x)) }); setRows([]); setFile(""); toast("Đã lưu chi phí"); }}>Xác nhận lưu</button>
      </div>
    </>
  );
}

/* ---------- So sánh thuế ---------- */
// Giả định minh họa: PA1 = doanh thu × 1,5% (GTGT 1% + TNCN 0,5%); PA2 = (doanh thu − chi phí) × 15%.
// Hãy thay bằng thuế suất đúng theo ngành nghề & quy định hiện hành.
const R1 = 0.015, R2 = 0.15;
function Compare({ data }) {
  const rev = data.months.reduce((a, b) => a + b, 0), exp = data.expenses.reduce((a, b) => a + b, 0);
  const t1 = rev * R1, t2 = Math.max(0, rev - exp) * R2, best = t2 < t1 ? 2 : 1;
  const mt = (i) => data.months[i] * R1, mt2 = (i) => Math.max(0, data.months[i] - data.expenses[i]) * R2;
  const pts = (f, c) => { const v = [6, 7, 8, 9, 10, 11].map(f), mx = Math.max(...[6, 7, 8, 9, 10, 11].map(mt), 1); return v.map((y, i) => `${40 + i * 120},${130 - (y / mx) * 110}`).join(" "); };
  return (
    <>
      <h1 className="pt">So sánh & tối ưu phương án thuế</h1>
      <div className="grid4">{[["Doanh thu thực tế", rev], ["Chi phí thực tế", exp], ["Doanh thu dự kiến 12 tháng", rev], ["Chi phí dự kiến 12 tháng", exp]].map(([l, v]) => <div className="stat" key={l}><span>{l}</span><b>{fmt(v)} VND</b></div>)}</div>
      <div className="cmp">
        <div>
          <div className="panel" style={{ padding: 0, overflowX: "auto" }}>
            <table><thead><tr><th></th><th style={{ textAlign: "center" }}>Phương án 1<br /><small>Tính theo doanh thu</small></th><th style={{ textAlign: "center" }}>Phương án 2<br /><small>Tính theo thu nhập</small></th></tr></thead>
              <tbody><tr><td><b>Thuế phải nộp (VND / năm)</b></td><td>{fmt(t1)}</td><td>{fmt(t2)}</td></tr>
                <tr><td><b>Điều kiện áp dụng</b></td><td>Áp dụng với hộ kinh doanh tính thuế theo tỷ lệ % trên doanh thu</td><td>Áp dụng với hộ kinh doanh tính thuế dựa trên thu nhập (doanh thu trừ chi phí hợp lệ)</td></tr>
                <tr><td><b>Đủ/Không đủ điều kiện</b></td><td><span className="pill ok">Đủ</span></td><td><span className={`pill ${exp > 0 ? "ok" : "warn"}`}>{exp > 0 ? "Đủ" : "Cần có chi phí"}</span></td></tr></tbody></table>
          </div>
          <div className="panel" style={{ marginTop: 16 }}>
            <h3>Dự báo nghĩa vụ thuế TNCN các kỳ tới</h3>
            <svg viewBox="0 0 760 160" width="100%" role="img" aria-label="Biểu đồ dự báo thuế">
              <polyline fill="none" stroke="var(--navy)" strokeWidth="2.5" points={pts(mt)} /><polyline fill="none" stroke="#7fb4f5" strokeWidth="2.5" points={pts(mt2)} />
              {[7, 8, 9, 10, 11, 12].map((x, i) => <text key={x} x={40 + i * 120} y="154" fontSize="12" textAnchor="middle" fill="var(--muted)">Tháng {x}</text>)}
            </svg>
            <div className="legend"><span><u style={{ background: "var(--navy)" }} />Phương án 1 – Tính theo doanh thu</span><span><u style={{ background: "#7fb4f5" }} />Phương án 2 – Tính theo thu nhập</span></div>
          </div>
        </div>
        <div className="rec">
          <small style={{ textDecoration: "underline" }}>PHƯƠNG ÁN ĐỀ XUẤT:</small>
          <h2 style={{ fontSize: 28, margin: "8px 0 16px" }}>Phương án {best}</h2><hr style={{ borderColor: "#f3e3a0" }} />
          <b>Tiết kiệm</b><div className="big">{fmt(Math.abs(t1 - t2))}</div><small>VND / năm</small><hr style={{ borderColor: "#f3e3a0" }} />
          <b>Lý do đề xuất</b>
          <ul><li>Thuế phải nộp thấp hơn phương án {best === 2 ? 1 : 2}</li><li>Chi phí thực tế cao giúp giảm thu nhập chịu thuế</li></ul>
        </div>
      </div>
    </>
  );
}

/* ---------- Hỏi đáp luật thuế ---------- */
function Chat() {
  const first = { q: "Doanh thu bao nhiêu thì hộ kinh doanh phải nộp thuế?", t: "10:24" };
  const [hist, setHist] = useState([first]);
  const [cur, setCur] = useState(0);
  const [txt, setTxt] = useState("");
  const ask = (q) => { if (!q.trim()) return; setHist([{ q, t: new Date().toTimeString().slice(0, 5) }, ...hist]); setCur(0); setTxt(""); /* TODO: gọi API hỏi đáp */ };
  const sugg = ["Cách tính thuế khoán cho hộ kinh doanh", "Thay đổi doanh thu thì nộp thuế thế nào?", "Hộ kinh doanh có được xuất hóa đơn không?", "Nộp thuế trễ hạn có bị phạt không?"];
  return (
    <>
      <div className="chat">
        <div className="panel hist">
          <button className="btn" style={{ width: "100%" }} onClick={() => { setTxt(""); setCur(-1); }}>+ Cuộc trò chuyện mới</button>
          <h3 style={{ textDecoration: "underline", margin: "18px 0 6px" }}>Lịch sử hội thoại</h3>
          {hist.map((h, i) => <button key={i} onClick={() => setCur(i)}>{h.q}<small>Hôm nay - {h.t}</small></button>)}
        </div>
        <div>
          {cur >= 0 ? (<>
            <div className="bubble"><span>{hist[cur].q}</span><small>{hist[cur].t}</small></div>
            <div className="panel" style={{ marginTop: 12 }}>
              <div className="ans">
                <div>
                  <b style={{ color: "var(--blue)", fontSize: 14 }}>Câu trả lời</b>
                  <p style={{ fontSize: 14 }}>Hộ kinh doanh có doanh thu từ 100 triệu đồng/năm trở lên thuộc diện phải nộp thuế giá trị gia tăng (GTGT) và thuế thu nhập cá nhân (TNCN) theo phương pháp khoán.</p>
                  <b style={{ color: "var(--blue)", fontSize: 14 }}>Căn cứ pháp lý</b>
                  <p style={{ fontSize: 13 }}>Luật Quản lý thuế 2019, Điều 3<br />Nghị định 126/2020/NĐ-CP, Điều 3</p>
                  <div className="warnbox"><b>Cảnh báo / lưu ý</b><br />Trường hợp doanh thu chưa rõ ràng hoặc có nhiều nguồn thu, bạn nên cung cấp thêm thông tin để được tư vấn chính xác hơn.</div>
                </div>
                <div className="guide"><b style={{ color: "var(--blue)" }}>Hướng dẫn thực hiện</b>
                  {["Xác định doanh thu dự kiến trong năm", "Liên hệ cơ quan thuế để đăng ký thuế khoán", "Nhận thông báo mức thuế phải nộp", "Nộp thuế theo thông báo theo kỳ"].map((s, i) => <p key={i}>{i + 1}&nbsp; {s}</p>)}</div>
              </div>
              <p style={{ fontSize: 14, margin: "18px 0 0" }}>Câu hỏi gợi ý tiếp theo</p>
              <div className="sug">{sugg.map((s) => <button key={s} onClick={() => ask(s)}>{s}</button>)}</div>
            </div></>) : <div className="panel">Hãy nhập câu hỏi đầu tiên về luật thuế cho hộ kinh doanh.</div>}
          <div className="send">
            <button className="link" aria-label="Đính kèm">📎</button>
            <input placeholder="Nhập câu hỏi về luật thuế cho hộ kinh doanh..." value={txt} onChange={(e) => setTxt(e.target.value)} onKeyDown={(e) => e.key === "Enter" && ask(txt)} />
            <select aria-label="Ngôn ngữ"><option>VI</option><option>EN</option></select>
            <button className="btn" onClick={() => ask(txt)}>Gửi</button>
          </div>
        </div>
      </div>
    </>
  );
}

/* ---------- App ---------- */
export default function App() {
  const [user, setUser] = useState(null);
  const [page, setPage] = useState("overview");
  const [msg, setMsg] = useState("");
  const [data, setData] = useState({ months: Array(12).fill(0), expenses: Array(12).fill(0) });
  const tax = useMemo(() => {
    const r = data.months.reduce((a, b) => a + b, 0), e = data.expenses.reduce((a, b) => a + b, 0);
    return Math.min(r * R1, Math.max(0, r - e) * R2) || 0;
  }, [data]);
  const full = { ...data, tax };
  const toast = (m) => { setMsg(m); setTimeout(() => setMsg(""), 2200); };
  const label = NAV.find((n) => n[0] === page)[1];
  const view = { overview: <Overview data={full} />, profile: <Profile toast={toast} />, revenue: <Revenue data={data} setData={setData} toast={toast} />, invoice: <Invoice data={data} setData={setData} toast={toast} />, compare: <Compare data={data} />, chat: <Chat /> }[page];
  return (
    <>
      <style>{css}</style>
      {!user ? <Auth onLogin={setUser} /> : (
        <div className="shell">
          <aside className="side">
            <div className="brand">TaxMate<b>AI</b></div><small>Trợ lý thuế cho hộ kinh doanh</small>
            {NAV.map(([k, l, ic]) => <button key={k} className={page === k ? "on" : ""} onClick={() => setPage(k)}><span aria-hidden>{ic}</span><span>{l}</span></button>)}
          </aside>
          <main className="main">
            <div className="top"><div className="crumb"><b>Trang chủ</b> / <span>{label}</span></div><div className="user">{user}<div className="avatar">{user.split(" ").slice(-2).map((w) => w[0]).join("").toUpperCase()}</div></div></div>
            {view}
          </main>
        </div>
      )}
      {msg && <div className="toast" role="status">{msg}</div>}
    </>
  );
}
