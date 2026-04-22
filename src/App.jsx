import React, { useState, useEffect } from "react";

const App = () => {
  const [loggedUser, setLoggedUser] = useState(null);
  const [isRegistering, setIsRegistering] = useState(false);
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [cart, setCart] = useState([]);
  const [allUsers, setAllUsers] = useState([]);
  const [form, setForm] = useState({ username: "", password: "", role: "cliente" });

  const API_URL = "http://127.0.0.1:5260/api";

  const loadData = async () => {
    try {
      const p = await fetch(`${API_URL}/produtos`).then(r => r.json());
      const o = await fetch(`${API_URL}/pedidos`).then(r => r.json());
      setProducts(p);
      setOrders(o);
      if (loggedUser?.role === 'admin') {
        const u = await fetch(`${API_URL}/usuarios`).then(r => r.json());
        setAllUsers(u);
      }
    } catch (e) { console.error("Erro de conexão"); }
  };

  useEffect(() => { if (loggedUser) loadData(); }, [loggedUser]);

  const handleAuth = async (e) => {
    e.preventDefault();
    const endpoint = isRegistering ? "usuarios/register" : "usuarios/login";
    const res = await fetch(`${API_URL}/${endpoint}`, {
      method: "POST", headers: {"Content-Type":"application/json"}, body: JSON.stringify(form)
    });
    if (res.ok) {
      if (isRegistering) { alert("Conta criada!"); setIsRegistering(false); }
      else setLoggedUser(await res.json());
    } else alert("Utilizador ou senha incorretos!");
  };

  const toggleStock = async (id, current) => {
    await fetch(`${API_URL}/produtos/${id}/stock`, {
      method: "PATCH", headers: {"Content-Type":"application/json"}, body: JSON.stringify({ emFalta: !current })
    });
    loadData();
  };

  const updateStatus = async (id, next) => {
    await fetch(`${API_URL}/pedidos/${id}`, {
      method: "PATCH", headers: {"Content-Type":"application/json"}, body: JSON.stringify({ status: next })
    });
    loadData();
  };

  if (!loggedUser) return (
    <div style={styles.authPage}>
      <form style={styles.authCard} onSubmit={handleAuth}>
        <h2 style={{color: '#5d4037'}}>☕ Cafetaria Lara</h2>
        <input style={styles.input} placeholder="Username" onChange={e => setForm({...form, username: e.target.value})} required />
        <input style={styles.input} type="password" placeholder="Password" onChange={e => setForm({...form, password: e.target.value})} required />
        {isRegistering && (
          <select style={styles.input} onChange={e => setForm({...form, role: e.target.value})}>
            <option value="cliente">Cliente</option>
            <option value="func">Funcionário</option>
            <option value="admin">Admin</option>
          </select>
        )}
        <button type="submit" style={styles.btnMain}>{isRegistering ? "Criar Conta" : "Entrar"}</button>
        <p onClick={() => setIsRegistering(!isRegistering)} style={styles.toggleText}>
          {isRegistering ? "Voltar ao Login" : "Não tem conta? Registe-se aqui"}
        </p>
      </form>
    </div>
  );

  return (
    <div style={styles.appShell}>
      <nav style={styles.nav}>
        <h3>Cafetaria Digital</h3>
        <div>
          <span style={{marginRight: '15px'}}>{loggedUser.username} ({loggedUser.role})</span>
          <button onClick={() => setLoggedUser(null)} style={styles.btnOut}>Sair</button>
        </div>
      </nav>

      <div style={styles.content}>
        {/* VISTA CLIENTE */}
        {loggedUser.role === 'cliente' && (
          <div style={styles.clientGrid}>
            <div style={styles.menu}>
              {products.map(p => (
                <div key={p.id} style={{...styles.pCard, opacity: p.emFalta ? 0.5 : 1}} onClick={() => !p.emFalta && setCart([...cart, p])}>
                  <img src={p.imagemUrl || "https://placehold.co/100/A0522D/FFF?text=Cafe"} alt={p.nome} style={styles.pImg} />
                  <h4>{p.nome}</h4>
                  <p>{p.emFalta ? "ESGOTADO" : `€${p.preco.toFixed(2)}`}</p>
                </div>
              ))}
            </div>
            <div style={styles.cart}>
              <h3>O Teu Carrinho (€{cart.reduce((a,b)=>a+b.preco,0).toFixed(2)})</h3>
              {cart.map((it, i) => <div key={i} style={styles.cartItem}>{it.nome}</div>)}
              <button style={styles.btnMain} onClick={async () => {
                const order = { clienteId: loggedUser.id, total: cart.reduce((a,b)=>a+b.preco,0), status: "Pendente" };
                await fetch(`${API_URL}/pedidos`, { method: "POST", headers: {"Content-Type":"application/json"}, body: JSON.stringify(order) });
                setCart([]); loadData(); alert("Pedido Enviado!");
              }} disabled={cart.length === 0}>Finalizar Pedido</button>
            </div>
          </div>
        )}

        {/* VISTA FUNCIONÁRIO */}
        {loggedUser.role === 'func' && (
          <div style={styles.row}>
            <div style={styles.box}>
              <h3>📦 Gestão de Stock</h3>
              {products.map(p => (
                <div key={p.id} style={styles.listItem}>
                  <span>{p.nome}</span>
                  <button style={p.emFalta ? styles.btnGreen : styles.btnRed} onClick={() => toggleStock(p.id, p.emFalta)}>
                    {p.emFalta ? "Repor" : "Falta"}
                  </button>
                </div>
              ))}
            </div>
            <div style={styles.box}>
              <h3>🔥 Pedidos na Cozinha</h3>
              {orders.filter(o => o.status !== "Entregue").map(o => (
                <div key={o.id} style={styles.listItem}>
                  <span>Pedido #{o.id} ({o.status})</span>
                  <button style={styles.btnGreen} onClick={() => updateStatus(o.id, "Entregue")}>Entregar</button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* VISTA ADMIN */}
        {loggedUser.role === 'admin' && (
          <div style={styles.adminView}>
            <div style={styles.statsRow}>
              <div style={{...styles.statCard, background: '#ffcdd2'}}>
                <h3>⚠️ Em Falta</h3>
                {products.filter(p=>p.emFalta).map(p=><p key={p.id}>{p.nome}</p>)}
              </div>
              <div style={{...styles.statCard, background: '#c8e6c9'}}>
                <h3>💰 Total Vendas</h3>
                <p style={{fontSize: '24px'}}>€{orders.reduce((a,b)=>a+b.total,0).toFixed(2)}</p>
              </div>
            </div>
            <div style={styles.box}>
              <h3>👥 Gestão de Equipa</h3>
              {allUsers.map(u => <div key={u.id} style={styles.listItem}>{u.username} - <b>{u.role}</b></div>)}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

// ESTILOS (CSS-in-JS para não perder o design)
const styles = {
  authPage: { height: '100vh', display: 'flex', justifyContent: 'center', alignItems: 'center', background: '#efebe9' },
  authCard: { background: 'white', padding: '30px', borderRadius: '12px', boxShadow: '0 4px 20px rgba(0,0,0,0.1)', textAlign: 'center', width: '300px' },
  input: { width: '100%', padding: '10px', margin: '10px 0', border: '1px solid #d7ccc8', borderRadius: '6px' },
  btnMain: { width: '100%', padding: '10px', background: '#5d4037', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer' },
  toggleText: { color: '#8d6e63', fontSize: '13px', cursor: 'pointer', marginTop: '15px' },
  appShell: { minHeight: '100vh', background: '#fafafa' },
  nav: { background: '#5d4037', color: 'white', padding: '10px 40px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
  content: { padding: '40px' },
  clientGrid: { display: 'grid', gridTemplateColumns: '1fr 300px', gap: '30px' },
  menu: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))', gap: '20px' },
  pCard: { background: 'white', padding: '15px', borderRadius: '10px', boxShadow: '0 2px 8px rgba(0,0,0,0.05)', textAlign: 'center', cursor: 'pointer' },
  pImg: { width: '100%', borderRadius: '8px', marginBottom: '10px' },
  cart: { background: 'white', padding: '20px', borderRadius: '10px', height: 'fit-content' },
  cartItem: { padding: '5px 0', borderBottom: '1px solid #eee' },
  row: { display: 'flex', gap: '30px' },
  box: { flex: 1, background: 'white', padding: '20px', borderRadius: '10px' },
  listItem: { display: 'flex', justifyContent: 'space-between', padding: '10px 0', borderBottom: '1px solid #eee' },
  btnRed: { background: '#e57373', color: 'white', border: 'none', padding: '5px 10px', borderRadius: '4px' },
  btnGreen: { background: '#81c784', color: 'white', border: 'none', padding: '5px 10px', borderRadius: '4px' },
  btnOut: { background: 'transparent', color: 'white', border: '1px solid white', padding: '5px 10px', borderRadius: '4px', cursor: 'pointer' },
  statsRow: { display: 'flex', gap: '20px', marginBottom: '30px' },
  statCard: { flex: 1, padding: '20px', borderRadius: '10px' }
};

export default App;