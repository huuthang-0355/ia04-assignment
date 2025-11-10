import { useState } from "react";

function Game() {
    // 5. alter history to store the location
    const [history, setHistory] = useState([
        { squares: Array(9).fill(null), location: { row: null, col: null } },
    ]);
    const [currentMove, setCurrentMove] = useState(0);
    const xIsNext = currentMove % 2 === 0;
    const currentSquares = history[currentMove];
    const [isSorted, setIsSorted] = useState(false); // 3. state to check if list is sorted.

    function handlePlay(nextSquares) {
        const nextHistory = [...history.slice(0, currentMove + 1), nextSquares];
        setHistory(nextHistory);
        setCurrentMove(nextHistory.length - 1);
    }

    function handleSort(e) {
        e.preventDefault();
        setIsSorted((isSorted) => !isSorted);
    }

    function jumpTo(nextMove) {
        setCurrentMove(nextMove);
    }

    const moves = history.map((element, move) => {
        const description =
            move > 0
                ? `Go to move #${move} (${element.location.row}, ${element.location.col})` // 5. display location from element.location
                : "Go to game start";

        return (
            <li key={move}>
                {/* 1. check if move is current move. */}
                {move !== currentMove ? (
                    <button onClick={() => jumpTo(move)}>{description}</button>
                ) : (
                    <p>
                        You are at move #{move}{" "}
                        {`(${element.location.row}, ${element.location.col})`}{" "}
                        {/* 5. display location from element.location. */}
                    </p> // 1. Show current move.
                )}
            </li>
        );
    });

    // 3. create a new moveList with sorted moves (we sort by index, so we just need to reverse the list)
    const moveList = isSorted ? [...moves].reverse() : moves;

    return (
        <div className="game">
            <div className="game-board">
                <Board
                    xIsNext={xIsNext}
                    squares={currentSquares.squares} // 5. pass currentSquares.squares instead of currentSquares.
                    onPlay={handlePlay}
                />
            </div>
            <div className="game-info">
                <ol>{moveList}</ol>
                {/* 3. add toggle button to sort */}
                <button className="toggle" onClick={handleSort}>
                    {isSorted ? "↑ Asc" : "↓ Desc"}
                </button>
            </div>
        </div>
    );
}

function Board({ xIsNext, squares, onPlay }) {
    function handleClick(i) {
        if (calculateWinner(squares).winner || squares[i]) return;

        const nextSquare = [...squares];

        if (!xIsNext) nextSquare[i] = "O";
        if (xIsNext) nextSquare[i] = "X";

        // 5. calculate the based-1 location for the move.
        const row = Math.floor(i / 3) + 1;
        const col = (i % 3) + 1;

        // 5. create new nextSquare in format being similar to history list.
        const nextSquares = { squares: nextSquare, location: { row, col } };

        onPlay(nextSquares);
    }

    const { winner, position } = calculateWinner(squares);

    // 2. Use two loops in oder to generate 3x3 tables
    const boardRows = [];

    for (let row = 0; row < 3; row++) {
        const squareRows = [];
        for (let col = 0; col < 3; col++) {
            const index = row * 3 + col;

            squareRows.push(
                <Square
                    key={index}
                    value={squares[index]}
                    isWinner={winner !== null && position.includes(index)} // 4. conditions for highlighting the three squares caused the win
                    onSquareClick={() => handleClick(index)}
                />
            );
        }

        boardRows.push(
            <div className="board-row" key={row}>
                {squareRows}
            </div>
        );
    }

    const status = winner
        ? `Winner: ${winner}`
        : squares.every((square) => square !== null) // 4. condtions for displaying draw result.
        ? "Result: Draw"
        : `Next player: ${xIsNext ? "X" : "O"}`;

    return (
        <>
            <div className="status">{status}</div>
            {boardRows}
        </>
    );
}

function Square({ value, onSquareClick, isWinner }) {
    return (
        <button
            className={`square ${isWinner ? "square--winner" : ""}`} // 4. class winner with background yellow
            onClick={onSquareClick}
        >
            {value}
        </button>
    );
}

function calculateWinner(squares) {
    const lines = [
        [0, 1, 2],
        [3, 4, 5],
        [6, 7, 8],
        [0, 3, 6],
        [1, 4, 7],
        [2, 5, 8],
        [0, 4, 8],
        [2, 4, 6],
    ];
    for (let i = 0; i < lines.length; i++) {
        const [a, b, c] = lines[i];
        if (
            squares[a] &&
            squares[a] === squares[b] &&
            squares[a] === squares[c]
        ) {
            return { winner: squares[a], position: [a, b, c] }; // 4. function is altered to return position array containing index
            // of all three squares casued the win.
        }
    }
    return { winner: null, position: [] };
}

export default Game;
