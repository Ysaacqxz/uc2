function compraConfirmada(){
    alert("O código para resgatar o jogo foi enviado para o seu e-mail, Obrigado pela preferência");
}
function confirmarCompra(event){
    event.preventDefault()
    let email = document.getElementById("email").value
    let nome = document.getElementById("nome").value;
    let edicao = document.getElementById("edicao").value;
    edicaovalor = edicao.substring(edicao.indexOf("@") +1 );
    edicaotexto = edicao.substring(0, edicao.indexOf("@")  );
    console.log(edicaotexto)
    console.log(edicaovalor);
    let preco = 0;
    
    console.log(edicao);
    
    switch(Number(edicaovalor)){
        case  1:
            preco = 149.90;
            break;
        case  2:
            preco = 299.90
            break;
        case  3:
            preco = 379.90
            break
        case   4:
            preco = 279.40;
            break;
        case   5:
            preco = 499.90
            break
        case  6:
            preco = 329.90
            break;
        case  7:
            preco = 389.20
            break;
        case   8:
            preco = 169.90
            break;
        case   9:
            preco = 284.90
            break;
        case   10:
            preco = 289.90
            break;
        case   11:
            preco = 114.90;
            break;
        case  12:
            preco = 114.90
            break;
        case  13:
            preco = 129.00
            break;
        case  14:
            preco = 150.00
            break;
        case  15:
            preco = 165.00
            break;
    }
    let selectplat = document.querySelector('input[name="plat"]:checked')
    const plat = selectplat.value
    let select = document.querySelector('input[name="pag"]:checked')
    const pag = select.value
    console.log(pag)
    let resultado = document.getElementById("resul")
    
    resultado.innerHTML=`
        <legend>Resumo</legend>
        <p>Comprador:${nome}</p>
        <p>Edição do jogo:${edicaotexto}</p>
        <p>Plataforma:${plat}</p>
        <p>Total: R$${preco}</p>
        <p>Forma de pagamento:${pag}</p>
        <p>Email: ${email}</p>
        <input type="checkbox" name="direitos" id="direitos" value="direitos"required>
        <label for="direitos">Ao confirmar a compra você está de acordo com os <a href="https://en.wikipedia.org/wiki/Terms_of_service">Termos de serviço</a></label>
        <br>
        <button class="btn btn-lg btn-success" onclick="compraConfirmada()">COMPRAR</button>`

}

