import { useEffect, useState } from 'react'
import type { Persona } from "../types"

const usePersona = () => {

  const [personas, setPersona] = useState<Persona[]>([])

  const traerPersonas = async () => {
    try {
      const respuesta = await fetch("https://rickandmortyapi.com/api/character")
      const datos = await respuesta.json()
      
      const listadoReal = datos.results.map((p: any, index: number) => ({
        id: p.id,                 
        nombre: p.name,  
        img: `https://rickandmortyapi.com/api/character/avatar/${p.id}.jpeg`,          
        estado: p.status,                 
               
      }))

      setPersona(listadoReal)
    } catch (error) {
      console.error("Error al traer los datos", error)
    }
  } 
  useEffect(() => {
    traerPersonas()
  }, [])
  return {
    personas
  }
}

export default usePersona