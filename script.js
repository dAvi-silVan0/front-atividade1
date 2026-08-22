//html
const listaPost = document.getElementById('posts-list');
const formaPost = document.getElementById('post-form');
const indicadorCarrega = document.getElementById('loading');
const menssageErro = document.getElementById('error-message');
const messageSucesso = document.getElementById('success-message');
const submitBtn = document.getElementById('submit-btn');

// URL do josé
const API_URL = 'https://jsonplaceholder.typicode.com/posts';

//Carregando
const carregandoA = (isFetching) => {
    if (isFetching) {
        indicadorCarrega.classList.remove('hidden');
        menssageErro.classList.add('hidden');
        messageSucesso.classList.add('hidden');
    } else {
        indicadorCarrega.classList.add('hidden');
    }
};

//erros amigaveis
const mostraErro = (message) => {
    menssageErro.textContent = message;
    menssageErro.classList.remove('hidden');
};

//asyncAwait e trycatch
async function fetchPosts() {
    carregandoA(true);
    try {
        //limite de 5 posts
        const resposta = await axios.get(`${API_URL}?_limit=5`);
        const posts = resposta.data;
        
        listaPost.innerHTML = ''; //limpar

        //título e corpo
        posts.forEach(post => {
            const li = document.createElement('li');
            li.innerHTML = `
                <h3>${post.title}</h3>
                <p>${post.body}</p>
            `;//crase 
            listaPost.appendChild(li);
        });
    } catch (error) {
        console.error("Detalhe do erro:", error);
        mostraErro('Ops! Não foi possível carregar a lista de posts no momento. Verifique sua conexão.');
    } finally {
        carregandoA(false);
    }
}

//novo post / trabalho extra 
async function criarPost(event) {
    event.preventDefault(); // Previne que a página recarregue ao enviar o form
    
    //pegar os valores digitados no form
    const titleValue = document.getElementById('title').value;
    const bodyValue = document.getElementById('body').value;
    
    carregandoA(true);
    submitBtn.disabled = true; //desabilita botão

    try {
        // Envia POST
        //axios .post
        const resposta = await axios.post(API_URL, {
            title: titleValue,
            body: bodyValue,
            userId: 1 // O JSONPlaceholder geralmente pede um userId padrão
        });
        
        //mensagem de sucesso
        messageSucesso.textContent = 'Post enviado com sucesso!';
        messageSucesso.classList.remove('hidden');
        
        //limpa formulário
        formaPost.reset();
        
        //post falso notopo da lista
        const li = document.createElement('li');
        li.classList.add('new-post');
        li.innerHTML = `
            <h3>${resposta.data.title} (Novo)</h3>
            <p>${resposta.data.body}</p>
        `;
        listaPost.prepend(li);

    } catch (error) {
        console.error("Detalhe do erro:", error);
        mostraErro('Ops! ocorreu um erro ao tentar salvar seu post. Tente novamente');
    } finally {
        carregandoA(false);
        submitBtn.disabled = false;
    }
}

//eventos
formaPost.addEventListener('submit', criarPost);

//chama a função listar posts
fetchPosts();

