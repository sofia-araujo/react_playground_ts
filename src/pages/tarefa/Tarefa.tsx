import { useEffect, useState } from 'react'

function Tarefa() {
  const [completed, setCompleted] = useState(false)
  const [tarefa, setTarefa] = useState("")
  
  useEffect(() => {
    if(completed){
      setTarefa("Tarefa concluída com sucesso!")
    } else{
      setTarefa("")
    }
  } , [completed])
  return (
    <div>
      <h1>Componente Tarefa</h1>
      <h2>{tarefa}</h2>
      <p>Conclua a tarefa</p>
      <button onClick={() => completed ? setCompleted(false) : setCompleted(true)}>
        {completed ? "Desmarcar" : "Marcar como concluída"}
      </button>
    </div>
  )
}

export default Tarefa