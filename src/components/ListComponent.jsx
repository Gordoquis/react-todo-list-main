import ItemComponent from "./ItemComponent";

function ListComponent({ tarefas, removerTarefa, concluirTarefa }) {
    return (
        <ul className="lista">

        {tarefas.map((tarefa, indice) => (
            <ItemComponent
                tarefa={tarefa}
                removerTarefa={removerTarefa}
                concluirTarefa={concluirTarefa}
                indice={indice}
            />

        ))}

      </ul>
    )
}

export default ListComponent
