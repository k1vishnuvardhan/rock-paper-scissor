let score = JSON.parse(localStorage.getItem('score')) || {
            Wins: 0,
            Losses: 0,
            Ties: 0
        };
        scoreElement();

        function playGame(usersMove) {
            let computerMove = pickComputerMove();
            let result = '';

            if (usersMove === 'scissors') {
                if (computerMove === 'scissors') {
                    result = 'Tie.';
                } else if (computerMove === 'rock') {
                    result = 'You lose.'
                } else if (computerMove === 'paper') {
                    result = 'You win.'
                }
            } else if (usersMove === 'paper') {
                if (computerMove === 'paper') {
                    result = 'Tie.';
                } else if (computerMove === 'scissors') {
                    result = 'You lose.'
                } else if (computerMove === 'rock') {
                    result = 'You win.'
                }
            } else if (usersMove === 'rock') {
                if (computerMove === 'rock') {
                    result = 'Tie.';
                } else if (computerMove === 'paper') {
                    result = 'You lose.'
                } else if (computerMove === 'scissors') {
                    result = 'You win.'
                }

            }
        document.querySelector('.js-result').innerHTML = result;
            if (result === 'You win.') {
                score.Wins += 1;
            } else if (result === 'You lose.') {
                score.Losses += 1;
            } else if (result === 'Tie.') {
                score.Ties += 1;
            }

          localStorage.setItem('score', JSON.stringify(score));
          document.querySelector('.js-result').innerHTML = result;
        	document.querySelector('.js-move').innerHTML = `
            You 
            <img src="${usersMove}-emoji.png" class="move-icon">
            <img src="${computerMove}-emoji.png" class="move-icon">computer
            `;
            scoreElement();


        }
        function scoreElement() {
            document.querySelector('.js-score').innerHTML = `Wins: ${score.Wins}, Losses: ${score.Losses}, Ties: ${score.Ties}`;
        }

        function pickComputerMove() {
            let computerMove = '';
            const randomNumber = Math.random();
            if (randomNumber < 1 / 3 && randomNumber >= 0) {
                computerMove = 'rock';
            } else if (randomNumber < 2 / 3 && randomNumber >= 1 / 3) {
                computerMove = 'paper';
            } else if (randomNumber < 1 && randomNumber >= 2 / 3) {
                computerMove = 'scissors';
            }
            return computerMove;
        }