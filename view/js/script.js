const API_URL = "http://localhost:3000/api/produtos";

document.querySelector(".cadastro-form").addEventListener("submit", async (e) => {
  e.preventDefault();

  const form = e.target;


  const nome = form.querySelector("#product-name").value.trim();
  const precoCusto = parseFloat(form.querySelector("#product-cost").value);
  const precoVenda = parseFloat(form.querySelector("#product-price").value);
  const estoque = parseFloat(form.querySelector("#product-stock").value);

 
  let msgBox = document.querySelector(".msg-box");
  if (!msgBox) {
    msgBox = document.createElement("div");
    msgBox.className = "msg-box";
    msgBox.style.display = "block";
    form.prepend(msgBox);
  }

  msgBox.innerHTML = "";
  msgBox.style.color = "red"; 



  if (!nome) {
    msgBox.innerHTML = "❌ O nome do produto não pode estar vazio.";
    return;
  }

  if (precoCusto <= 0 || precoVenda <= 0) {
    msgBox.innerHTML = "❌ Os preços não podem ser negativos ou iguais a zero.";
    return;
  }

  if (estoque <= 0 || isNaN(estoque)) {
    msgBox.innerHTML = "❌ O estoque deve ser maior que zero.";
    return;
  }


  const formData = new FormData();

  formData.append("codigo", form.querySelector("#product-code").value);
  formData.append("codigo_barras", form.querySelector("#product-barcode").value);
  formData.append("nome", nome);
  formData.append("descricao", form.querySelector("#product-description").value);
  formData.append("categoria", form.querySelector("#product-category").value);
  formData.append("marca", form.querySelector("#product-brand").value);
  formData.append("preco_custo", precoCusto);
  formData.append("preco_venda", precoVenda);
  formData.append("preco_promocional", form.querySelector("#product-promo").value);
  formData.append("estoque_atual", estoque);
  formData.append("estoque_minimo", form.querySelector("#product-min-stock").value);
  formData.append("unidade", form.querySelector("#product-unit").value);
  formData.append("fornecedor_id", form.querySelector("#product-supplier").value);

  const file = form.querySelector("#product-image").files[0];
  if (file) {
    formData.append("productImage", file);
  }

 
  try {
    const response = await fetch(API_URL, {
      method: "POST",
      body: formData,
    });

    const result = await response.json();

    if (result.error) {
      msgBox.style.color = "red";
      msgBox.innerHTML = "❌ " + result.error;
      return;
    }

    msgBox.style.color = "green";
    msgBox.innerHTML = "✔ Produto cadastrado com sucesso!";

    form.reset();

  } catch (error) {
    console.error(error);
    msgBox.style.color = "red";
    msgBox.innerHTML = "❌ Erro ao conectar com o servidor.";
  }
});
