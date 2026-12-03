//Arquivo que contém as rotas para se comunicar com o backend, de onde vai vir as coisas, as conexões

//Token para Login - quando entra no site com e-mail e senha, ele te fornece um token ("crachá")
const getAuthHeaders = () => {
    const token = localStorage.getItem("token"); 

    return token ? {Authorization: `Bearer ${token}`}: {};
};

const request = async (url, option = {}) => {

    const  headers = {
        ...(option.body instanceof FormData ? {} : { "Content-Type": "application/json"}), 
        ...getAuthHeaders(),
        ...option.headers, 
    };

    const response = await fetch (url, {...option, headers});
    //async ..... await -> esperar o servidor responder

    if (response.status === 401 || response.status ===403) {
        if (localStorage.getItem('token')){
            localStorage.removeItem ('token');
            localStorage.removeItem ('ueser');

            window.dispatchEvent(new Event('auth-change'));
        }

    }
    //erro 401 = nao autenticado
    //erro 403 = 

    if (!response.ok) {
        const errorData = await response.json().catch(() => ({}))

        throw new Error (
            errorData.mensagem || errorData.message || `Erro na requisição (Status: ${response.status})`
        )
    }

    const texto = await response.text();
    return texto ? JSON.parse(texto) : null;

};

export const api = {
      auth: {
    login: (email, senha) =>
      request('/api/auth/login', { 
        method: 'POST', 
        body: JSON.stringify({ email, senha }) }),

    cadastro: (nome, email, senha) =>
      request('/api/auth/cadastro', { 
        method: 'POST', 
        body: JSON.stringify({ nome, email, senha }) }),
  },

  filmes: {

    listar: () => request('/api/filmes'),

    buscarPorId: (id) => request (`/api/filmes/${id}`),

    criar: (filme) => request ("/api/filmes", {method: 'POST', body: JSON.stringify(filme)}), //POST -> subir 

    atualizar: (id, filme) => request(`/api/filmes/${id}`, {method: 'PUT', body: JSON.stringify(filme)}), //PUT -> alteracao

    deletar: (id) => request (`/api/filmes/${id}`, {method: 'DELETE'}),

    uploadImagem: (id, arquivo) => {
        const formData = new FormData();
        formData.append('imagem', arquivo)

        return request(`/api/filmes/${id}/imagem`, {method: 'POST', body: formData});
    },

    removerImagem: (id) => request (`/api/filmes/${id}/imagem`, {method: 'DELETE'}),
  },

  salas:{
    //endpoints é cada um dos caminhos
    listar: () => request ("/api/salas"), //n'ao informa o metodo, então é GET
    buscarPorId: (id) => request (`/api/salas/${id}`),
    criarSala: (sala) => request("/api/salas", {method: "POST", body: JSON.stringify(sala)}), //o corpo é os dados que você envia para o backend
    deletar: (id) => request (`/api/salas/${id}`, {method: "DELETE"}),
  },

  sessoes: {
    // listarPorFilme e listarPorData
    listarPorFilme: (filmeId) => request(`/api/sessoes?filmeId=${filmeId}`), // ? - Query Parameters
    listarPorData: (data) => request (`/api/sessoes?data=${data}`),
    listarAssentos: (id) => request (`/api/sessoes/${id}/assentos`),

    //buscarPorId , criar e deletar 
    buscarPorId: (id) => request (`/api/sessoes/${id}`),
    criar: (sessoes) => request ("/api/sessoes", {method: 'POST', body: JSON.stringify(sessoes)}),
    deletar: (id) => request (`/api/sessoes/${id}`, {method: 'DELETE'}),
    
  },

  avaliacoes: {
    listar: (filmeId) => request (`/api/avaliacoes/${filmeId}/avaliacoes`),
    criar: (filmeId,avaliacao) => request (`/api/filmes/${filmeId}/avaliacoes`, {method: 'POST', body: JSON.stringify(avaliacao)}),
  },

  admin: {
    listarReservas: () => request ('/api/admin/reservas'),
    gerarRelatorio: () => request ('/api/admin/reservas'),
    promoverUsuario: (id) => request (`/api/admin/usuarios/${id}/promover`, {method: 'PATCH'}),
  },

  reservas: {
    listarMinhas: ()=> request ("/api/reservas/minhas"),
    cancelar: (id) => request (`/api/reservas/${id}`, {method: 'DELETE'}), 
    criar: (sessaoId, assentoIds) => request ('/api/reservas', {method: 'POST', body: JSON.stringify({sessaoId, assentoIds})})
  },

};


