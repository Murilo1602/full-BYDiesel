const API = "http://localhost:3000/peça";

let peças = [];
let peçaAtual = null;


const peçasMock = [
    { id: 1, nome: "Santo Antônio Cromado", imagem: "https://www.pickupville.com.br/wp-content/uploads/2021/03/4.jpg", preco: 2000, categoria: "Estética externa", marca: "Keko" },
    { id: 2, nome: "Estribo Lateral Personalizado", imagem: "https://www.pickupville.com.br/wp-content/uploads/2021/03/3-1.jpg", preco: 1500, categoria: "Estética externa", marca: "Keko" },
    { id: 3, nome: "Espaçador de roda", imagem: "https://http2.mlstatic.com/D_NQ_NP_765037-MLB85161137076_052025-O.webp", preco: 1500, categoria: "Rodas/Estética", marca: "Diesel off road" },
    { id: 4, nome: "Ponteira de Escapamento Esportiva", imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT5ONO_xyqrA89kzK6iUQmM_fCcHGHvyEnbUzI0JIUvoxuIYcFr", preco: 600, categoria: "Estética/Performance Leve", marca: "Diesel off road" },
    { id: 5, nome: "Farol LED", imagem: "https://www.dieselhead.com.br/cdn/shop/files/D_NQ_NP_988855-MLB83411822906_042025-O.webp?v=1770159981&width=713", preco: 1000, categoria: "Iluminação Estética", marca: "Philips" },
    { id: 6, nome: "Capota maritima", imagem: "https://ekeko.vtexassets.com/arquivos/ids/166824/1.jpg?v=638962143387800000", preco: 1500, categoria: "Estética externa", marca: "Keko" },
    { id: 7, nome: "Grade Frontal Esportiva", imagem: "https://http2.mlstatic.com/D_NQ_NP_981903-MLB74966697156_032024-O.webp", preco: 1500, categoria: "Estética frontal", marca: "Importada/Original" },
    { id: 8, nome: "Roda Off-road Aro 22", imagem: "https://cdn.awsli.com.br/2500x2500/2679/2679159/produto/328133498/12345---2025-01-29t140634-099-0rrzo11ysv.jpg", preco: 13000, categoria: "Rodas", marca: "Diesel off road" },
    { id: 9, nome: "Kit Lift", imagem: "https://ozjimny.com/cdn/shop/products/Tough_Dog_Lift_Kit_5715e900-3dc2-417c-804c-e6172f6422b4.jpg?v=1579178318", preco: 4000, categoria: "Suspensão", marca: "Tough Dog" },
    { id: 10, nome: "Pneu Mud Terrain", imagem: "https://images.openai.com/thumbnails/url/Q7IuwXicDcnbEkJAAADQL3KJ2JhpGquhGdOFaoenhqUlWosV21f1O_1Nndfz_ZScs8FWlILiXjBe5BLPqCaTgae8wjJun8pQtoxVlGy69f9s55BbPj6r8Yho6s6PgmjHFR0vriis-7sJoHTEVb2EgdB1kfsAREaMeodYEkDudYzedXTZBdRjHswXZRJ2XNP5DXp7ZDwhtqZsSpPeJ31ITeNUDlsMxsZU51ULRPciP5G_PqM", preco: 1700, categoria: "Pneus", marca: "BFGoodrich" },
  ];

async function carregar() {
    try {
        const res = await fetch(`${API}/listar`);
        peças = await res.json();

       
        if (!peças || peças.length === 0) {
            peças = peçasMock;
        }

    } catch (err) {
        console.warn("Usando dados mock (backend off)");
        peças = peçasMock;
    }

    render();
}


function render() {
    const cards = document.getElementById("cards");
    cards.innerHTML = "";

    peças.forEach(c => {
        cards.innerHTML += `
            <div class="box" onclick="abrir(${c.id})">
                <img src="${c.imagem}">
                <div class="info">
                    <span class="nome">${c.nome}</span>
                    <span>${c.marca} • ${c.categoria}</span>
                    <span class="valor">
                        R$ ${Number(c.preco).toLocaleString("pt-BR")}
                    </span>
                </div>
            </div>
        `;
    });
}

document.getElementById("formCad").addEventListener("submit", async (e) => {
    e.preventDefault();

    const peça = {
        nome: nome.value,
        imagem: imagem.value,
        preco: Number(preco.value),
        categoria: categoria.value,
        marca: marca.value
    };

    try {
        await fetch(`${API}/cadastrar`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(peça)
        });

        carregar();

    } catch {
        peça.id = Date.now();
        peças.push(peça);
        render();
    }

    cadastro.classList.add("oculto");
    formCad.reset();
});

function abrir(id) {
    peçaAtual = peças.find(c => c.id == id);

    titulo.innerText = peçaAtual.nome;
    img.src = peçaAtual.imagem;

    nomeEdit.value = peçaAtual.nome;
    imgEdit.value = peçaAtual.imagem;
    precoEdit.value = peçaAtual.preco;
    categoriaEdit.value = peçaAtual.categoria;
    marcaEdit.value = peçaAtual.marca;
    
    

    detalhes.classList.remove("oculto");
}

async function salvarEdicao() {
    const atualizado = {
        nome: nomeEdit.value,
        imagem: imgEdit.value,
        preco: Number(precoEdit.value),
        categoria: categoriaEdit.value,
        marca: marcaEdit.value
       
    };

    try {
        await fetch(`${API}/atualizar/${peçaAtual.id}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(atualizado)
        });

    } catch {
        Object.assign(peçaAtual, atualizado);
    }

    detalhes.classList.add("oculto");
    render();
}

async function excluirPeça() {
    try {
        await fetch(`${API}/excluir/${peçaAtual.id}`, {
            method: "DELETE"
        });

    } catch {
        peças = peças.filter(c => c.id !== peçaAtual.id);
    }

    detalhes.classList.add("oculto");
    render();
}

carregar();