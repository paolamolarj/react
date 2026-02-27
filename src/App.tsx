import "./App.css"
import {Card} from "./card"
import usePersona from "./hooks/usePersona"

function App() {
  const { personas } = usePersona()

  return (
    <main className="app">
      <h1 className="app__title">Rick & Morty</h1>

      <div className="app__grid">
        {personas.map((p) => (
          <Card key={p.id} nombre={p.nombre} imagen={p.img} estado={p.estado} />
        ))}
      </div>
    </main>
  )
}

export default App