import { useState, useEffect } from 'react'
import './App.css'

const CLASES = ['Guerrero', 'Mago', 'Arquero', 'Pícaro', 'Paladín', 'Chamán', 'Monje', 'Cazador']
const RAZAS = ['Humano', 'Elfo', 'Enano', 'Orco', 'Tiefling', 'Draconiano', 'Gnomo', 'Semiorco']
const ALINEAMIENTOS = ['Caótico Bueno', 'Neutral Bueno', 'Legal Bueno', 'Caótico Neutral', 'Neutral', 'Legal Neutral', 'Caótico Malo', 'Neutral Malo', 'Legal Malo']

const PERSONAJES_EJEMPLO = [
  {
    id: 1,
    nombre: 'Aragorn',
    clase: 'Guerrero',
    raza: 'Humano',
    nivel: 15,
    alineamiento: 'Legal Bueno',
    fuerza: 18,
    destreza: 16,
    constitucion: 17,
    inteligencia: 14,
    sabiduria: 16,
    carisma: 15,
    historia: 'Un guerrero valiente que lidera con honor y determinación.'
  },
  {
    id: 2,
    nombre: 'Gandalf',
    clase: 'Mago',
    raza: 'Humano',
    nivel: 20,
    alineamiento: 'Legal Bueno',
    fuerza: 10,
    destreza: 12,
    constitucion: 14,
    inteligencia: 20,
    sabiduria: 19,
    carisma: 17,
    historia: 'Un mago sabio y poderoso con miles de años de experiencia.'
  },
  {
    id: 3,
    nombre: 'Legolas',
    clase: 'Arquero',
    raza: 'Elfo',
    nivel: 16,
    alineamiento: 'Neutral Bueno',
    fuerza: 15,
    destreza: 19,
    constitucion: 15,
    inteligencia: 13,
    sabiduria: 14,
    carisma: 16,
    historia: 'Un arquero élfico con una puntería impecable y reflejos sobrehumanos.'
  }
]

function App() {
  const [personajes, setPersonajes] = useState([])
  const [mostrarFormulario, setMostrarFormulario] = useState(false)
  const [personajeSeleccionado, setPersonajeSeleccionado] = useState(null)
  const [editando, setEditando] = useState(false)
  const [filtroClase, setFiltroClase] = useState('')
  const [filtroRaza, setFiltroRaza] = useState('')
  const [busqueda, setBusqueda] = useState('')
  const [formulario, setFormulario] = useState({
    nombre: '',
    clase: CLASES[0],
    raza: RAZAS[0],
    nivel: 1,
    alineamiento: ALINEAMIENTOS[1],
    fuerza: 10,
    destreza: 10,
    constitucion: 10,
    inteligencia: 10,
    sabiduria: 10,
    carisma: 10,
    historia: ''
  })

  // Cargar personajes desde localStorage
  useEffect(() => {
    const guardados = localStorage.getItem('personajesRPG')
    if (guardados) {
      setPersonajes(JSON.parse(guardados))
    } else {
      setPersonajes(PERSONAJES_EJEMPLO)
      localStorage.setItem('personajesRPG', JSON.stringify(PERSONAJES_EJEMPLO))
    }
  }, [])

  // Guardar personajes en localStorage
  useEffect(() => {
    if (personajes.length > 0) {
      localStorage.setItem('personajesRPG', JSON.stringify(personajes))
    }
  }, [personajes])

  const resetFormulario = () => {
    setFormulario({
      nombre: '',
      clase: CLASES[0],
      raza: RAZAS[0],
      nivel: 1,
      alineamiento: ALINEAMIENTOS[1],
      fuerza: 10,
      destreza: 10,
      constitucion: 10,
      inteligencia: 10,
      sabiduria: 10,
      carisma: 10,
      historia: ''
    })
  }

  const abrirFormularioCrear = () => {
    setEditando(false)
    resetFormulario()
    setMostrarFormulario(true)
  }

  const abrirFormularioEditar = (personaje) => {
    setEditando(true)
    setFormulario(personaje)
    setMostrarFormulario(true)
  }

  const crearOEditarPersonaje = (e) => {
    e.preventDefault()
    if (editando) {
      setPersonajes(personajes.map(p => p.id === formulario.id ? formulario : p))
      alert('¡Personaje actualizado!')
    } else {
      const nuevoPersonaje = {
        id: Date.now(),
        ...formulario
      }
      setPersonajes([...personajes, nuevoPersonaje])
      alert('¡Personaje creado exitosamente!')
    }
    resetFormulario()
    setMostrarFormulario(false)
  }

  const eliminarPersonaje = (id) => {
    if (confirm('¿Está seguro de que desea eliminar este personaje?')) {
      setPersonajes(personajes.filter(p => p.id !== id))
      setPersonajeSeleccionado(null)
    }
  }

  const obtenerColorClase = (clase) => {
    const colores = {
      'Guerrero': '#d4a574',
      'Mago': '#9b59b6',
      'Arquero': '#27ae60',
      'Pícaro': '#e67e22',
      'Paladín': '#f39c12',
      'Chamán': '#8e44ad',
      'Monje': '#16a085',
      'Cazador': '#c0392b'
    }
    return colores[clase] || '#7f8c8d'
  }

  // Filtrar personajes
  const personajesFiltrados = personajes.filter(p => {
    const coincideClase = !filtroClase || p.clase === filtroClase
    const coincideRaza = !filtroRaza || p.raza === filtroRaza
    const coincideBusqueda = !busqueda || p.nombre.toLowerCase().includes(busqueda.toLowerCase())
    return coincideClase && coincideRaza && coincideBusqueda
  })

  return (
    <div className="app-container">
      <header className="header">
        <h1>⚔️ Forja de Héroes ⚔️</h1>
        <p>Crea las leyendas de tu mundo</p>
      </header>

      <div className="contenido-principal">
        {!personajeSeleccionado ? (
          <>
            <button 
              className="btn-crear"
              onClick={abrirFormularioCrear}
            >
              {mostrarFormulario ? 'Cancelar' : '✨ Crear Leyenda'}
            </button>

            {mostrarFormulario && (
              <form className="formulario" onSubmit={crearOEditarPersonaje}>
                <h2>{editando ? 'Editar Leyenda' : 'Crear Nueva Leyenda'}</h2>
                
                <div className="form-row">
                  <div className="form-group">
                    <label>Nombre del Héroe</label>
                    <input
                      type="text"
                      value={formulario.nombre}
                      onChange={(e) => setFormulario({...formulario, nombre: e.target.value})}
                      required
                      placeholder="Ej: Artorias"
                    />
                  </div>
                  <div className="form-group">
                    <label>Oficio</label>
                    <select
                      value={formulario.clase}
                      onChange={(e) => setFormulario({...formulario, clase: e.target.value})}
                    >
                      {CLASES.map(c => <option key={c}>{c}</option>)}
                    </select>
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>Origen</label>
                    <select
                      value={formulario.raza}
                      onChange={(e) => setFormulario({...formulario, raza: e.target.value})}
                    >
                      {RAZAS.map(r => <option key={r}>{r}</option>)}
                    </select>
                  </div>
                  <div className="form-group">
                    <label>Rango</label>
                    <input
                      type="number"
                      min="1"
                      max="20"
                      value={formulario.nivel}
                      onChange={(e) => setFormulario({...formulario, nivel: parseInt(e.target.value)})}
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label>Naturaleza</label>
                  <select
                    value={formulario.alineamiento}
                    onChange={(e) => setFormulario({...formulario, alineamiento: e.target.value})}
                  >
                    {ALINEAMIENTOS.map(a => <option key={a}>{a}</option>)}
                  </select>
                </div>

                <div className="atributos-grid">
                  {['fuerza', 'destreza', 'constitucion', 'inteligencia', 'sabiduria', 'carisma'].map(attr => (
                    <div key={attr} className="atributo-input">
                      <label>{attr.charAt(0).toUpperCase() + attr.slice(1)}</label>
                      <input
                        type="number"
                        min="3"
                        max="20"
                        value={formulario[attr]}
                        onChange={(e) => setFormulario({...formulario, [attr]: parseInt(e.target.value)})}
                      />
                    </div>
                  ))}
                </div>

                <div className="form-group">
                  <label>Crónica/Trasfondo</label>
                  <textarea
                    value={formulario.historia}
                    onChange={(e) => setFormulario({...formulario, historia: e.target.value})}
                    placeholder="Cuéntanos la epopeya de este héroe..."
                  />
                </div>

                <button type="submit" className="btn-guardar">
                  {editando ? 'Guardar Cambios' : 'Registrar Leyenda'}
                </button>
              </form>
            )}

            {!mostrarFormulario && (
              <div className="filtros">
                <div className="filtro-grupo">
                  <input
                    type="text"
                    placeholder="🔍 Buscar héroe..."
                    value={busqueda}
                    onChange={(e) => setBusqueda(e.target.value)}
                    className="filtro-busqueda"
                  />
                </div>
                <div className="filtro-grupo">
                  <select
                    value={filtroClase}
                    onChange={(e) => setFiltroClase(e.target.value)}
                    className="filtro-select"
                  >
                    <option value="">Todos los Oficios</option>
                    {CLASES.map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
                <div className="filtro-grupo">
                  <select
                    value={filtroRaza}
                    onChange={(e) => setFiltroRaza(e.target.value)}
                    className="filtro-select"
                  >
                    <option value="">Todos los Orígenes</option>
                    {RAZAS.map(r => <option key={r} value={r}>{r}</option>)}
                  </select>
                </div>
              </div>
            )}

            <div className="galeria">
              <h2>Registro de Héroes ({personajesFiltrados.length})</h2>
              <div className="personajes-grid">
                {personajesFiltrados.length > 0 ? (
                  personajesFiltrados.map(personaje => (
                    <div 
                      key={personaje.id} 
                      className="tarjeta-personaje"
                      style={{borderLeftColor: obtenerColorClase(personaje.clase)}}
                    >
                      <div className="clase-badge" style={{backgroundColor: obtenerColorClase(personaje.clase)}}>
                        {personaje.clase}
                      </div>
                      <h3>{personaje.nombre}</h3>
                      <p className="raza-nivel">{personaje.raza} • Rango {personaje.nivel}</p>
                      <p className="alineamiento">{personaje.alineamiento}</p>
                      <div className="tarjeta-acciones">
                        <button 
                          className="btn-ver"
                          onClick={() => setPersonajeSeleccionado(personaje)}
                        >
                          Ver Crónica
                        </button>
                      </div>
                    </div>
                  ))
                ) : (
                  <p className="sin-resultados">No se encontraron héroes con esos criterios...</p>
                )}
              </div>
            </div>
          </>
        ) : (
          <div className="detalle-personaje">
            <button className="btn-volver" onClick={() => setPersonajeSeleccionado(null)}>
              ← Volver al Registro
            </button>
            
            <div className="personaje-detalle">
              <div className="header-detalle" style={{borderBottomColor: obtenerColorClase(personajeSeleccionado.clase)}}>
                <h1>{personajeSeleccionado.nombre}</h1>
                <p className="subtitulo">{personajeSeleccionado.raza} • {personajeSeleccionado.clase}</p>
              </div>

              <div className="info-principal">
                <div className="info-item">
                  <span className="label">Rango</span>
                  <span className="valor">{personajeSeleccionado.nivel}</span>
                </div>
                <div className="info-item">
                  <span className="label">Naturaleza</span>
                  <span className="valor">{personajeSeleccionado.alineamiento}</span>
                </div>
              </div>

              <div className="atributos-detalle">
                <h3>Atributos del Guerrero</h3>
                <div className="atributos-lista">
                  {['fuerza', 'destreza', 'constitucion', 'inteligencia', 'sabiduria', 'carisma'].map(attr => (
                    <div key={attr} className="atributo-detalle">
                      <span className="nombre-attr">{attr.charAt(0).toUpperCase() + attr.slice(1)}</span>
                      <div className="barra-atributo">
                        <div 
                          className="barra-relleno"
                          style={{width: `${(personajeSeleccionado[attr] / 20) * 100}%`}}
                        ></div>
                      </div>
                      <span className="valor-attr">{personajeSeleccionado[attr]}</span>
                    </div>
                  ))}
                </div>
              </div>

              {personajeSeleccionado.historia && (
                <div className="historia">
                  <h3>Crónica</h3>
                  <p>{personajeSeleccionado.historia}</p>
                </div>
              )}

              <div className="botones-detalle">
                <button 
                  className="btn-editar"
                  onClick={() => abrirFormularioEditar(personajeSeleccionado)}
                >
                  ✏️ Editar Leyenda
                </button>
                <button 
                  className="btn-eliminar"
                  onClick={() => eliminarPersonaje(personajeSeleccionado.id)}
                >
                  🗑️ Eliminar
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default App
