function verificar(){
    let data = new Date() 
    let ano = data.getFullYear() // trazedno uma variavel que vai trazer o ano completo exemplo 2026 inves de 26
    let fAno = document.getElementById('txtano') // aqui eh o ano que a pessoa colocou no formulario usou o id do html da caixa de ano
    let res = document.getElementById('res') // aqui pegando o resultado e mostrando no html pelo id que criamos na div res
    if(fAno.value.length == 0 || Number(fAno.value) > ano){ // aqui estoum fazendo uma verificaçao no que  a pessoa coloca de ano no meu input
        window.alert('Erro verifique os dados e tente novamente')
    } else{ 
        let fsex = document.getElementsByName('radsex') // aqui estou pegando o sexo que a pessoa selecionou 
        let idade = ano - Number(fAno.value) // aqui estou fazendo a conta do ano digitado menos o ano que estamos 
        let genero = ''
        let img = document.createElement('img') // aqui estou criando uma tag img 
        img.setAttribute('id', 'foto') //  aqui eu dei um id para img chamado de foto 
        if(fsex[0].checked) { // aqui quer dizer que ele eh masculino, pq ta pegando o valor 0 
            genero = 'Homem'
            if (idade >= 0 && idade < 10){
                //criança
            }else if(idade < 21 ){
                //jovem
            }else if(idade < 50 ){
                //adulto
            }else {
                // idoso
            }
        }else if (fsex[1].checked) {
            genero = 'Mulher'
            if (idade >= 0 && idade < 10){
                //criança
            }else if(idade < 21 ){
                //jovem
            }else if(idade < 50 ){
                //adulta
            }else {
                // idosa
            }
        }
        res.style.textAlign = 'center' // centralizando a linha 
        res.innerHTML = `Detectamos ${genero} com ${idade} Anos.` //  aqui estamos exibindo mensagem na tela 
        res.appendChild(img)// coloca para aparecer embaixo, depois do detectamos e etc 
    }
}