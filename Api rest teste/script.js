const containerBlogs = document.querySelector('.container-blogs');
const btnCarregarBlogs = document.querySelector('.btn-carregarblog');
const btnLimparBlogs = document.querySelector('.btn-limparblogs');

const mensagemErro = () => {
   return Toastify({
      text: "Erro ao carregar dados",
      duration: 850,
      close: true,
      gravity: "top", // `top` or `bottom`
      position: "center", // `left`, `center` or `right`
      stopOnFocus: true, // Prevents dismissing of toast on hover
      style: {
         background: "linear-gradient(to right, #00b09b, #96c93d)",
      },
   }).showToast();
}

const mensagemSucesso = () => {
   return Toastify({
      text: "Dados encontrados com sucesso",
      duration: 850,
      close: true,
      gravity: "top", // `top` or `bottom`
      position: "center", // `left`, `center` or `right`
      stopOnFocus: true, // Prevents dismissing of toast on hover
      style: {
         background: "linear-gradient(to right, #00b09b, #96c93d)",
      },
   }).showToast();
}

const pegarDados = async () => {
   const URL = 'https://shrimo.com/fake-api/blog';
   try {
      const req = await fetch(URL);
      const res = await req.json();
      if (req.status === 200) {
         mensagemSucesso();
         inserirDadosNaTela(res.blogs)
      }
      console.log(req);
      console.log(res);
   } catch (e) {
      mensagemErro();
   }
}

const inserirDadosNaTela = (blogs) => {
   blogs.map(blog => {
      const h2Element = document.createElement('h2');
      h2Element.textContent = blog.title;

      const h5Element = document.createElement('h5');
      h5Element.textContent = blog.content;

      const pElement = document.createElement('p');
      pElement.textContent = blog.author;

      const blogDiv = document.createElement('div');
      blogDiv.appendChild(h2Element);
      blogDiv.appendChild(h5Element);
      blogDiv.appendChild(pElement);

      containerBlogs.appendChild(blogDiv);
   })
}

btnCarregarBlogs.addEventListener('click', () => {
   pegarDados();
})

btnLimparBlogs.addEventListener('click', () => {
   containerBlogs.textContent = '';
})
