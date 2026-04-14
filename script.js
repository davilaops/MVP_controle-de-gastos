const form = document.getElementById("form");
  const lista = document.getElementById("lista");
  const totalEl = document.getElementById("total");

  let gastos = [];

  form.addEventListener("submit", function(e) {
    e.preventDefault();

    const descricao = document.getElementById("descricao").value;
    const valor = parseFloat(document.getElementById("valor").value);
    const categoria = document.getElementById("categoria").value;

    if (!descricao || !valor || !categoria) return;

    gastos.push({ descricao, valor, categoria });

    atualizarTela();
    form.reset();
  });

  function atualizarTela() {
    lista.innerHTML = "";

    let total = 0;

    gastos.forEach((gasto, index) => {
      total += gasto.valor;

      const tr = document.createElement("tr");

      const classeValor = gasto.valor > 100 ? "danger" : "";

      tr.innerHTML = `
        <td class="edit" onclick="editar(${index})">${gasto.descricao}</td>
        <td>${gasto.categoria}</td>
        <td class="${classeValor}">R$ ${gasto.valor.toFixed(2)}</td>
        <td>
          <button class="delete-btn" onclick="remover(${index})">X</button>
        </td>
      `;

      lista.appendChild(tr);
    });

    totalEl.textContent = total.toFixed(2);
  }

  function remover(index) {
    gastos.splice(index, 1);
    atualizarTela();
  }

  function editar(index) {
    const novoValor = prompt("Novo valor:", gastos[index].valor);
    const novaDesc = prompt("Nova descrição:", gastos[index].descricao);

    if (novoValor !== null && novaDesc !== null) {
      gastos[index].valor = parseFloat(novoValor);
      gastos[index].descricao = novaDesc;
      atualizarTela();
    }
  }