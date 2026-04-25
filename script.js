(() => {
    const cells = document.querySelectorAll('.cell');
    const userSelection = [];
    let winner = null;
    let currentPlayer = null;

    Array.from(cells).map((cell) => {
        cell.addEventListener('click', (event) => {
            event.target.textContent = currentPlayerSymbol;
        })
    })

    function createPlayer(symbol) {
        return {symbol}
    }

    const playerX = createPlayer("x")
    const playerO = createPlayer("o")

    

})()