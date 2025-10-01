A idéia é construir uma SPA (Single-Page Application) de Lista de Tarefas que resolve dois problemas comuns:

--> Organização: Permite ao usuário não apenas listar todas as suas tarefas, mas também destacá-las como "favoritas", visualizando-as em uma página separada e mais limpa.

--> Persistência de Dados: As tarefas não desaparecem quando o usuário fecha ou atualiza a página. A aplicação "lembra" do estado anterior, proporcionando uma experiência de uso contínua.

Para alcançar isso, foi usado uma arquitetura com Roteamento para criar as diferentes páginas e o hook useEffect para salvar os dados no navegador.# ToDoListComFavoritoCorrecao
