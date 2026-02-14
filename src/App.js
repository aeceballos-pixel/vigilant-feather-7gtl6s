import React, { useState, useEffect } from "react";
import { Edit2, Save, Phone, Share2, Lock, X, Check } from "lucide-react";

// ==============================================================================
// ⬇️⬇️⬇️ CONFIGURACIÓN DE IMÁGENES ⬇️⬇️⬇️
// ==============================================================================

// 1. Link del LOGO PRINCIPAL:
const LINK_LOGO_PRINCIPAL =
  "https://i.postimg.cc/nLrzd3mF/Captura-de-pantalla-2026-02-14-113321.png";

// 2. Link del FONDO GIRATORIO:
const LINK_IMAGEN_FONDO =
  "https://i.postimg.cc/gkGGSM9t/Whats-App-Image-2026-02-14-at-11-20-31.jpg";

// ==============================================================================

const TeocaliGrecaO_Backup = ({ className, style }) => {
  const segments = Array.from({ length: 8 }).map((_, i) => {
    const rotation = i * 45;
    return (
      <g key={i} transform={`rotate(${rotation} 50 50)`}>
        <path
          d="M 52 14 L 64 14 L 64 26 L 56 26 L 56 20 L 60 20 L 60 18 L 52 18 Z"
          fill="currentColor"
        />
        <path
          d="M 48 14 L 36 14 L 36 26 L 44 26 L 44 20 L 40 20 L 40 18 L 48 18 Z"
          fill="currentColor"
          transform="scale(-1, 1) translate(-100, 0)"
        />
      </g>
    );
  });
  return (
    <svg
      viewBox="0 0 100 100"
      className={className}
      style={style}
      fill="currentColor"
    >
      <circle
        cx="50"
        cy="50"
        r="46"
        stroke="currentColor"
        strokeWidth="4"
        fill="none"
      />
      <circle
        cx="50"
        cy="50"
        r="28"
        stroke="currentColor"
        strokeWidth="3"
        fill="none"
      />
      <circle cx="50" cy="50" r="25" fill="black" />
      <circle
        cx="50"
        cy="50"
        r="37"
        stroke="currentColor"
        strokeWidth="16"
        strokeDasharray="8 15"
        fill="none"
        className="opacity-90"
      />
    </svg>
  );
};

const TeocaliLogo_Backup = () => {
  const fontStyle = {
    fontFamily: '"Times New Roman", Times, serif',
    fontWeight: 900,
  };
  return (
    <div className="relative inline-flex justify-center items-center select-none py-6">
      <div
        className="absolute flex items-center justify-center tracking-tighter opacity-80"
        style={{
          ...fontStyle,
          transform: "translate(0, -4px)",
          color: "#CE1126",
        }}
      >
        <span className="text-6xl md:text-8xl">TE</span>
        <TeocaliGrecaO_Backup className="w-12 h-12 md:w-20 md:h-20 mx-1" />
        <span className="text-6xl md:text-8xl">CALI</span>
      </div>
      <div
        className="absolute flex items-center justify-center tracking-tighter opacity-80"
        style={{
          ...fontStyle,
          transform: "translate(0, 4px)",
          color: "#006847",
        }}
      >
        <span className="text-6xl md:text-8xl">TE</span>
        <TeocaliGrecaO_Backup className="w-12 h-12 md:w-20 md:h-20 mx-1" />
        <span className="text-6xl md:text-8xl">CALI</span>
      </div>
      <div className="relative z-10 text-white flex items-center justify-center tracking-tighter mix-blend-normal">
        <span className="text-6xl md:text-8xl drop-shadow-md" style={fontStyle}>
          TE
        </span>
        <TeocaliGrecaO_Backup className="w-12 h-12 md:w-20 md:h-20 mx-1 text-white" />
        <span className="text-6xl md:text-8xl drop-shadow-md" style={fontStyle}>
          CALI
        </span>
      </div>
    </div>
  );
};

// --- DATOS DEL MENÚ ---
const MENU_TEOCALI = [
  {
    id: "pizzas",
    titulo: "NUESTRAS PIZZAS",
    items: [
      {
        id: 1,
        nombre: "TEOCALI",
        descripcion: "Queso, jamón y morrón.",
        precio: 18000,
        destacado: true,
      },
      {
        id: 2,
        nombre: "SUPER TEOCALI",
        descripcion: "Queso, jamón, morrón, huevo, palmito y salsa golf.",
        precio: 24000,
        destacado: true,
      },
      { id: 3, nombre: "Común", descripcion: "Queso.", precio: 10000 },
      {
        id: 4,
        nombre: "Común Doble",
        descripcion: "Doble queso.",
        precio: 12000,
      },
      {
        id: 5,
        nombre: "Común con Morrón",
        descripcion: "Queso y morrón.",
        precio: 16000,
      },
      {
        id: 6,
        nombre: "Común con Huevo",
        descripcion: "Queso y huevo.",
        precio: 16000,
      },
      {
        id: 7,
        nombre: "Común con Anchoas",
        descripcion: "Queso y anchoas.",
        precio: 16000,
      },
      {
        id: 8,
        nombre: "Jamón y Queso",
        descripcion: "Queso y jamón.",
        precio: 16000,
      },
      {
        id: 9,
        nombre: "Común c/ Morrón y Anchoas",
        descripcion: "Queso, morrón y anchoas.",
        precio: 18000,
      },
      {
        id: 10,
        nombre: "4 Quesos",
        descripcion: "Muzzarella, sardo, roquefort y provolone.",
        precio: 22000,
      },
      {
        id: 11,
        nombre: "Mixta",
        descripcion: "Queso, huevo y morrón.",
        precio: 18000,
      },
      { id: 12, nombre: "Fugazza", descripcion: "Cebolla.", precio: 10000 },
      {
        id: 13,
        nombre: "Fugazzeta",
        descripcion: "Queso y cebolla.",
        precio: 16000,
      },
      {
        id: 14,
        nombre: "Napolitana",
        descripcion: "Queso y rodajas de tomate.",
        precio: 18000,
      },
      {
        id: 15,
        nombre: "Napolitana Española",
        descripcion: "Queso, jamón, rodajas de tomate y morrón.",
        precio: 20000,
      },
      {
        id: 16,
        nombre: "Marinera",
        descripcion: "Queso, atún, huevo, morrón, roquefort y salsa golf.",
        precio: 24000,
      },
      {
        id: 17,
        nombre: "Vienesa",
        descripcion: "Queso, panceta y huevo.",
        precio: 20000,
      },
      {
        id: 18,
        nombre: "Roquefort",
        descripcion: "Queso, anchoas, morrón y roquefort.",
        precio: 22000,
      },
      {
        id: 19,
        nombre: "Roquefort con Nueces",
        descripcion: "Queso, huevo, nuez, roquefort y salsa golf.",
        precio: 24000,
      },
      {
        id: 20,
        nombre: "Roquefort con Ananá",
        descripcion: "Queso, roquefort, huevo, ananá, guinda y salsa golf.",
        precio: 24000,
      },
      {
        id: 21,
        nombre: "Champignon",
        descripcion: "Queso, huevo, morrón y champignon.",
        precio: 22000,
      },
      {
        id: 22,
        nombre: "Salame",
        descripcion: "Queso, salame y orégano.",
        precio: 20000,
      },
      {
        id: 23,
        nombre: "Yemita",
        descripcion: "Queso, jamón y huevo.",
        precio: 18000,
      },
      {
        id: 24,
        nombre: "Jamón, Queso y Anchoas",
        descripcion: "Queso, jamón y anchoas.",
        precio: 20000,
      },
      {
        id: 25,
        nombre: "Berlinesa",
        descripcion: "Queso, jamón, palmitos, ananá, salsa golf y guindas.",
        precio: 24000,
      },
      {
        id: 26,
        nombre: "Provolone",
        descripcion: "Queso, orégano y provolone.",
        precio: 20000,
      },
      {
        id: 27,
        nombre: "Rúcula",
        descripcion: "Queso, rúcula, parmesano y huevo.",
        precio: 18000,
      },
      {
        id: 28,
        nombre: "Rúcula con Jamón",
        descripcion: "Queso, rúcula y jamón crudo.",
        precio: 24000,
      },
      {
        id: 29,
        nombre: "Jamón Crudo con Ananá",
        descripcion: "Queso, jamón crudo, ananá y aceitunas negras.",
        precio: 22000,
      },
      {
        id: 30,
        nombre: "Jamón Crudo y Queso",
        descripcion: "Queso, jamón crudo y aceitunas negras.",
        precio: 24000,
      },
    ],
  },
  {
    id: "empanadas",
    titulo: "EMPANADAS",
    nota: "Docena: $20.000 | Unidad: $2.000",
    items: [
      { id: 31, nombre: "Dulces", precio: 2000 },
      { id: 32, nombre: "Saladas", precio: 2000 },
      { id: 33, nombre: "Árabes", precio: 2000 },
      { id: 34, nombre: "Jamón y Queso", precio: 2000 },
      { id: 35, nombre: "4 Quesos", precio: 2000 },
      { id: 36, nombre: "Pollo", precio: 2000 },
      { id: 37, nombre: "Cebolla", precio: 2000 },
      { id: 38, nombre: "Verdura", precio: 2000 },
    ],
  },
  {
    id: "lomitos",
    titulo: "LOMITO CON PAPAS",
    items: [
      {
        id: 39,
        nombre: "Común",
        descripcion: "Mayonesa, mostaza, tomate, lechuga, queso y lomo.",
        precio: 15800,
      },
      {
        id: 40,
        nombre: "Especial",
        descripcion:
          "Mayonesa, mostaza, tomate, lechuga, queso, jamón, huevo frito y lomo.",
        precio: 16800,
      },
    ],
  },
  {
    id: "hamburguesas",
    titulo: "HAMBURGUESA CON PAPAS",
    items: [
      {
        id: 41,
        nombre: "Común",
        descripcion: "Mayonesa, mostaza, tomate, lechuga, queso y carne.",
        precio: 9000,
      },
      {
        id: 42,
        nombre: "Especial",
        descripcion:
          "Mayonesa, mostaza, tomate, lechuga, queso, jamón, huevo frito y carne.",
        precio: 10000,
      },
    ],
  },
  {
    id: "pastas",
    titulo: "PASTAS",
    items: [
      { id: 43, nombre: "Ñoquis", precio: 8000 },
      { id: 44, nombre: "Tallarines", precio: 8000 },
      { id: 45, nombre: "Ravioles", precio: 8500 },
    ],
  },
  {
    id: "plato",
    titulo: "AL PLATO CON PAPAS",
    items: [
      { id: 46, nombre: "Milanesa de Carne", precio: 8800 },
      {
        id: 47,
        nombre: "Milanesa de Carne Napolitana",
        descripcion: "Milanesa, salsa y queso.",
        precio: 9800,
      },
      {
        id: 48,
        nombre: "Milanesa de Carne c/ Tomate",
        descripcion: "Milanesa, queso y rodajas de tomate.",
        precio: 9800,
      },
      {
        id: 49,
        nombre: "Milanesa de Carne Vienesa",
        descripcion: "Milanesa, queso y panceta.",
        precio: 9800,
      },
      {
        id: 50,
        nombre: "Milanesa de Carne Especial",
        descripcion: "Milanesa, queso, jamón y morrón.",
        precio: 9800,
      },
      {
        id: 51,
        nombre: "Milanesa de Carne Super Esp",
        descripcion: "Milanesa, queso, jamón, morrón y huevo.",
        precio: 10000,
      },
      { id: 52, nombre: "Milanesa de Pollo", precio: 8500 },
      {
        id: 53,
        nombre: "Milanesa de Pollo Napolitana",
        descripcion: "Milanesa, salsa y queso.",
        precio: 9500,
      },
      {
        id: 54,
        nombre: "Milanesa de Pollo c/ Tomate",
        descripcion: "Milanesa, queso y rodajas de tomate.",
        precio: 9500,
      },
      {
        id: 55,
        nombre: "Milanesa de Pollo Vienesa",
        descripcion: "Milanesa, queso y panceta.",
        precio: 9500,
      },
    ],
  },
];

const App = () => {
  const [secciones, setSecciones] = useState(MENU_TEOCALI);
  const [modoEdicion, setModoEdicion] = useState(false);
  const [mostrarLogin, setMostrarLogin] = useState(false);
  const [passwordInput, setPasswordInput] = useState("");
  const [errorLogin, setErrorLogin] = useState(false);

  useEffect(() => {
    const datosGuardados = localStorage.getItem("menuTeocali_v5");
    if (datosGuardados) {
      setSecciones(JSON.parse(datosGuardados));
    }
  }, []);

  const guardarCambios = (nuevosDatos) => {
    setSecciones(nuevosDatos);
    localStorage.setItem("menuTeocali_v5", JSON.stringify(nuevosDatos));
  };

  const actualizarPrecio = (seccionIndex, itemId, nuevoPrecio) => {
    const nuevasSecciones = [...secciones];
    const item = nuevasSecciones[seccionIndex].items.find(
      (i) => i.id === itemId
    );
    if (item) item.precio = Number(nuevoPrecio);
    guardarCambios(nuevasSecciones);
  };

  const actualizarTexto = (seccionIndex, itemId, campo, valor) => {
    const nuevasSecciones = [...secciones];
    const item = nuevasSecciones[seccionIndex].items.find(
      (i) => i.id === itemId
    );
    if (item) item[campo] = valor;
    guardarCambios(nuevasSecciones);
  };

  const handleCandadoClick = () => {
    if (modoEdicion) {
      setModoEdicion(false);
    } else {
      setMostrarLogin(true);
      setPasswordInput("");
      setErrorLogin(false);
    }
  };

  const validarPassword = () => {
    if (passwordInput === "42162794") {
      setModoEdicion(true);
      setMostrarLogin(false);
    } else {
      setErrorLogin(true);
    }
  };

  const formatPrecio = (precio) => {
    return new Intl.NumberFormat("es-AR", {
      style: "currency",
      currency: "ARS",
      minimumFractionDigits: 0,
    }).format(precio);
  };

  const abrirWhatsApp = () => {
    const numero = "5493534789418";
    const mensaje = encodeURIComponent("Hola! Quisiera hacer un pedido.");
    window.open(`https://wa.me/${numero}?text=${mensaje}`, "_blank");
  };

  return (
    <div className="min-h-screen bg-black text-white font-serif selection:bg-red-900 selection:text-white relative overflow-hidden">
      {/* FONDO GIRATORIO */}
      <div className="fixed inset-0 flex items-center justify-center pointer-events-none z-0">
        {LINK_IMAGEN_FONDO ? (
          <img
            src={LINK_IMAGEN_FONDO}
            className="w-[600px] h-[600px] animate-spin-slow object-contain opacity-50 filter invert"
            style={{ opacity: 0.1 }}
            alt="Fondo decorativo"
          />
        ) : (
          <TeocaliGrecaO_Backup className="w-[600px] h-[600px] animate-spin-slow text-white opacity-5" />
        )}
      </div>

      {/* Navbar Flotante */}
      <div className="fixed top-4 right-4 z-50">
        <button
          onClick={handleCandadoClick}
          className={`p-3 rounded-full shadow-2xl transition-all border-2 ${
            modoEdicion
              ? "bg-red-700 border-white text-white animate-pulse"
              : "bg-black/80 border-stone-800 text-stone-500 hover:text-white"
          }`}
          title={modoEdicion ? "Guardar y Salir" : "Editar Carta"}
        >
          {modoEdicion ? <Save size={24} /> : <Lock size={24} />}
        </button>
      </div>

      {/* MODAL DE LOGIN */}
      {mostrarLogin && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
          <div className="bg-stone-900 border border-stone-700 p-6 rounded-lg shadow-2xl w-full max-w-sm relative">
            <button
              onClick={() => setMostrarLogin(false)}
              className="absolute top-2 right-2 text-stone-500 hover:text-white"
            >
              <X size={20} />
            </button>
            <h3 className="text-xl font-serif text-white mb-4 text-center">
              Acceso Dueño
            </h3>
            <div className="space-y-4">
              <input
                type="password"
                value={passwordInput}
                onChange={(e) => setPasswordInput(e.target.value)}
                placeholder="Ingrese clave"
                className="w-full bg-black border border-stone-600 text-white p-3 rounded focus:border-white focus:outline-none text-center tracking-widest text-lg"
                autoFocus
              />
              {errorLogin && (
                <p className="text-red-500 text-xs text-center">
                  Contraseña incorrecta
                </p>
              )}
              <button
                onClick={validarPassword}
                className="w-full bg-red-700 hover:bg-red-600 text-white font-bold py-3 rounded uppercase tracking-widest text-sm"
              >
                Ingresar
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Encabezado */}
      <header className="relative z-10 pt-20 pb-16 text-center px-4 bg-gradient-to-b from-stone-900 via-stone-900/90 to-transparent">
        {/* LOGO PRINCIPAL */}
        <div className="mb-6 flex justify-center">
          {LINK_LOGO_PRINCIPAL ? (
            <img
              src={LINK_LOGO_PRINCIPAL}
              alt="TEOCALI Logo"
              className="max-w-[280px] md:max-w-[400px] h-auto object-contain drop-shadow-2xl"
            />
          ) : (
            <div className="transform scale-90 md:scale-100 transition-transform">
              <TeocaliLogo_Backup />
            </div>
          )}
        </div>

        <p className="text-stone-400 text-sm tracking-[0.3em] uppercase mt-2 border-t border-b border-stone-800 inline-block py-2 px-6">
          Pizzas, sándwiches y empanadas
        </p>

        {!modoEdicion && (
          <div className="mt-8 flex justify-center gap-4">
            <button
              onClick={abrirWhatsApp}
              className="bg-[#25D366] text-black px-6 py-2 rounded-sm font-sans font-bold text-sm uppercase tracking-wide flex items-center gap-2 hover:bg-white transition-colors"
            >
              <Phone size={18} /> Pedir WhatsApp
            </button>
            <button className="border border-stone-600 text-stone-300 px-6 py-2 rounded-sm font-sans text-sm uppercase tracking-wide flex items-center gap-2 hover:border-white hover:text-white transition-colors">
              <Share2 size={18} /> Compartir
            </button>
          </div>
        )}
      </header>

      {/* Modo Edición Banner */}
      {modoEdicion && (
        <div className="bg-stone-900/90 border-y border-red-600 p-3 text-center sticky top-0 z-40 backdrop-blur-md shadow-xl">
          <p className="text-red-500 font-sans text-sm font-bold uppercase tracking-wider">
            <Edit2 size={14} className="inline mr-2" /> Modo Edición
          </p>
        </div>
      )}

      {/* Menú Principal */}
      <main className="relative z-10 max-w-2xl mx-auto px-6 pb-20">
        {secciones.map((seccion, sIndex) => (
          <div key={seccion.id} className="mb-16">
            <div className="flex items-center gap-4 mb-8">
              <div className="h-px bg-stone-800 flex-grow"></div>
              <h2
                className="text-3xl md:text-4xl font-normal uppercase tracking-widest text-stone-200 text-center"
                style={{ fontFamily: '"Times New Roman", serif' }}
              >
                {seccion.titulo}
              </h2>
              <div className="h-px bg-stone-800 flex-grow"></div>
            </div>

            {seccion.nota && (
              <p className="text-center text-[#CE1126] mb-8 font-bold tracking-widest uppercase border border-stone-800/50 p-2 rounded bg-stone-900/30">
                {seccion.nota}
              </p>
            )}

            <div className="space-y-6">
              {seccion.items.map((item) => (
                <div
                  key={item.id}
                  className="group relative flex justify-between items-baseline border-b border-stone-800/30 pb-3 hover:border-stone-700 transition-colors"
                >
                  <div className="pr-4 flex-1">
                    <div className="flex items-center gap-2">
                      {modoEdicion ? (
                        <input
                          type="text"
                          value={item.nombre}
                          onChange={(e) =>
                            actualizarTexto(
                              sIndex,
                              item.id,
                              "nombre",
                              e.target.value
                            )
                          }
                          className="bg-stone-900 border border-stone-600 text-white w-full px-2 py-1 font-serif text-lg"
                        />
                      ) : (
                        <h3
                          className={`text-lg md:text-xl tracking-wide ${
                            item.destacado
                              ? "text-[#00c985] font-bold"
                              : "text-stone-100"
                          }`}
                        >
                          {item.nombre}
                        </h3>
                      )}
                    </div>
                    {(item.descripcion || modoEdicion) && (
                      <div className="mt-1">
                        {modoEdicion ? (
                          <textarea
                            value={item.descripcion || ""}
                            onChange={(e) =>
                              actualizarTexto(
                                sIndex,
                                item.id,
                                "descripcion",
                                e.target.value
                              )
                            }
                            className="w-full bg-stone-900 border border-stone-600 text-stone-400 text-sm p-1 h-16 font-sans"
                          />
                        ) : (
                          <p className="text-stone-500 text-sm font-sans italic leading-relaxed">
                            {item.descripcion}
                          </p>
                        )}
                      </div>
                    )}
                  </div>
                  <div className="flex items-center pl-2">
                    {!modoEdicion && (
                      <div className="hidden md:block w-24 border-b-2 border-dotted border-stone-800 mx-2 self-end mb-2 opacity-50"></div>
                    )}
                    {modoEdicion ? (
                      <div className="flex items-center bg-stone-800 px-2 rounded">
                        <span className="text-stone-500 text-sm mr-1">$</span>
                        <input
                          type="number"
                          value={item.precio}
                          onChange={(e) =>
                            actualizarPrecio(sIndex, item.id, e.target.value)
                          }
                          className="w-20 bg-transparent text-right font-bold text-white focus:outline-none py-2"
                        />
                      </div>
                    ) : (
                      <span
                        className="text-xl font-bold tracking-wide whitespace-nowrap text-stone-200"
                        style={{ fontVariantNumeric: "tabular-nums" }}
                      >
                        {formatPrecio(item.precio)}
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </main>

      <footer className="relative z-10 text-center py-12 border-t border-stone-900 bg-black text-stone-600 text-xs font-sans uppercase tracking-[0.2em]">
        <p>© 2026 Teocali Villa María</p>
      </footer>

      <style>{`
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .animate-spin-slow {
          animation: spin-slow 120s linear infinite;
        }
      `}</style>
    </div>
  );
};

export default App;
