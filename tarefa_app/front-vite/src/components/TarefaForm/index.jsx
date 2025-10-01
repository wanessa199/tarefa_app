import "./styles.css"

export function TarefaForm(){
    return(
        <form className="form-tarefa">
            <h3>Cadastro de Tarefa</h3>
            <label htmlFor="titulo">Título da Tarefa</label>
            <input 
            type="text"
            id="titulo"
            name="titulo"
            placeholder="Ex..: Estudar Javascript" 
            />

            <label htmlFor="descricao">Descreva sua Tarefa</label>
            <textarea 
            name="descricao" 
            id="descricao"
            placeholder="O que é preciso para realizar a tarefa"
            ></textarea>

            <label htmlFor="data_prazo">Defina uma Data limit</label>
            <input 
            type="date"
            id="data_prazo"
            name="data_prazo" 
            />

            <input type="submit" value="Cadastrar" />

        </form>
    )
}