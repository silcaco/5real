// Importa o hook useState do React
const { useState } = React;

/**
 * --- Componente Principal: ToDoList ---
 * Gerencia o estado de toda a lista de tarefas.
 */
function ToDoList() {
    // Estado principal: um array de objetos para guardar as tarefas.
    // Cada objeto tem: { id, text, completed }
    const [todos, setTodos] = useState([
        { id: 1, text: "Aprender React Hooks", completed: false },
        { id: 2, text: "Fazer o projeto da lista de tarefas", completed: true },
        { id: 3, text: "Estilizar o CSS", completed: false },
    ]);

    // Estado para guardar o texto digitado no campo de input
    const [newTodo, setNewTodo] = useState("");


    // Função para Adicionar uma nova tarefa
    function handleAddTodo(e) {
        e.preventDefault(); // Impede o recarregamento da página ao enviar o formulário
        
        if (newTodo.trim() === "") return; // Não adiciona tarefas vazias

        const novoItem = {
            id: Date.now(), // ID único baseado no timestamp atual
            text: newTodo,
            completed: false,
        };

        // Adiciona o novo item ao array, mantendo os existentes
        setTodos([...todos, novoItem]);
        setNewTodo(""); // Limpa o campo de input
    }


    // Função para Marcar/Desmarcar uma tarefa como concluída
    function handleToggleTodo(id) {
        // Mapeia (percorre) a lista e atualiza APENAS a tarefa com o ID correto
        const updatedTodos = todos.map(todo => {
            if (todo.id === id) {
                // Inverte o valor booleano 'completed'
                return { ...todo, completed: !todo.completed };
            }
            return todo;
        });
        
        setTodos(updatedTodos);
    }


    // Função para Remover uma tarefa
    function handleRemoveTodo(id) {
        // Filtra (cria um novo array sem) a tarefa com o ID a ser removido
        const filteredTodos = todos.filter(todo => todo.id !== id);
        
        setTodos(filteredTodos);
    }


    return (
        <div className="todo-container">
            {/* --- Formulário para Adicionar Tarefas --- */}
            <form onSubmit={handleAddTodo} className="todo-form">
                <input
                    type="text"
                    placeholder="Adicionar nova tarefa..."
                    value={newTodo}
                    onChange={(e) => setNewTodo(e.target.value)} // Atualiza 'newTodo' a cada digitação
                />
                <button type="submit">Adicionar</button>
            </form>

            {/* --- Lista de Tarefas --- */}
            <ul className="todo-list">
                {/* Mapeia o array 'todos' para criar um componente <li> para cada item */}
                {todos.map(todo => (
                    <li key={todo.id} className="todo-item">
                        {/* Checkbox para Concluir */}
                        <input
                            type="checkbox"
                            className="todo-checkbox"
                            checked={todo.completed}
                            onChange={() => handleToggleTodo(todo.id)} // Chama a função Toggle
                        />

                        {/* Texto da Tarefa (com classe 'completed' condicional) */}
                        <span className={`todo-text ${todo.completed ? 'completed' : ''}`}>
                            {todo.text}
                        </span>

                        {/* Botão de Remover (AGORA COM TEXTO) */}
                        <button
                            className="todo-remove-btn"
                            onClick={() => handleRemoveTodo(todo.id)} // Chama a função Remove
                        >
                            Remover 
                        </button>
                    </li>
                ))}
            </ul>
        </div>
    );
}

// --- RENDERIZAÇÃO ---
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<ToDoList />);