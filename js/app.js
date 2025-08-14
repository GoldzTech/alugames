let listaAlugada = 1;

function alterarStatus(id) {
        let gameClicado = document.getElementById(`game-${id}`);
        let imagem = gameClicado.querySelector('.dashboard__item__img');
        let botao = gameClicado.querySelector('.dashboard__item__button');

        if (imagem.classList.contains('dashboard__item__img--rented')) {
            let confirmacao = prompt('você tem certeza que deseja devolver este jogo? Digite "sim" para confirmar.');
            if (confirmacao !== 'sim') {
                return;
            }
            imagem.classList.remove('dashboard__item__img--rented');
            botao.classList.remove('dashboard__item__button--return');
            botao.textContent = 'Alugar';
            listaAlugada--;
            console.log("O numero de jogos alugados é de : " + listaAlugada);
          }  else { 
            imagem.classList.add('dashboard__item__img--rented');
             botao.classList.add('dashboard__item__button--return');
             botao.textContent = 'Devolver';
             listaAlugada++;
             console.log("O numero de jogos alugados é de: " + listaAlugada);
            }
        
        }

