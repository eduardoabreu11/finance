



Requisitos Funcionais

[]- Receber dados do usuario logado
    GET /usuarios/

[]- Editar o perfil do usuario
    PUT /usuarios/ (id usuario token)

[]- Editar senha do usuario
    PUT /usuario/password

[]- Usuario se autenticar no app/web
    POST / usuario/login

[]- Usuario cria sua propria conta
    POST usuario/registro

[]- Receber total receitas e despesa p/saldo
[]- Receber ultimos lanc. realizados
    GET / lancamentos/resumo (total receitas/despesas e list ult. lancamentos)

[]- Receber os lanc. em funcao do mes/ano e termo
    GET / lancamentos

[]- Editar lancamentos
    PUT /lancamentos/:id_lacamentos

[]- Excluir lancamentos
    DELETE /lancamentos/:id_lacamento

[]- Receber lista categorias
    GET /categorias

[]- Cadastrar novas categorias
    POST /categorias

[]- Editar novas categorias
    PUT /categorias/:id_categorias

[]- Excluir categorias
    DELETE /categorias/:id_categorias


Requisitos Nao Funcionais

[]- A conta do usuario pode ser usada no app/web
[]- JwT pra indentificar o usuario logado
[]- senha deve ser criptografada/HASH
[]- SQlite depois migro pra Postgree

Regras de Negocio

[]- Todos os campos obigatorios lancamento/usuario
[]- Nao deixar cadastrat 2 contas com o mesmo email
[]- Nao permitir excluir categoria que possui lancamento
[]- Nao permitir cadastrar lacamento com valor <=0

