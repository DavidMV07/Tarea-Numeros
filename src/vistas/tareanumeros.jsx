import "./numeros.css"
import React, { useState } from "react";

function esPrimo(num) {
    if (num < 2) return false;
    for (let i = 2; i <= Math.sqrt(num); i++) {
        if (num % i === 0) return false;
    }
    return true;
}

function getColor(num) {
    if (esPrimo(num)) return "black";
    if (num % 2 === 0) return "lightgreen";
    return "red";
}

export default function TareaNumeros() {
    const [input, setInput] = useState("");
    const [numbers, setNumbers] = useState([]);

    const handleChange = (e) => setInput(e.target.value);

    const handleSubmit = (e) => {
        e.preventDefault();
        const nums = input
            .split(/[\s,]+/)
            .map((n) => parseInt(n, 10))
            .filter((n) => !isNaN(n));
        setNumbers(nums);
    };

    return (
        <div className="Layout__Numeros">
            <div className="Info__Numeros">
                <h2>Lista</h2>
                <p>Los números impares se muestran en <span style={{color: "red", fontWeight: "bold"}}>rojo</span></p>
                <p>Los números pares en <span style={{color: "lightgreen", fontWeight: "bold"}}>verde</span></p>
                <p>Los números primos en <span style={{color: "black", fontWeight: "bold"}}>negro</span></p>
            </div>
            <div className="Numeros__container">
                <div className="Lista__Numeros">
                    <h2>Lista de Números</h2>
                    <form onSubmit={handleSubmit}>
                        <input
                            type="text"
                            value={input}
                            onChange={handleChange}
                            placeholder="Ejemplo: 2, 3, 4, 5"
                            style={{ width: 250 }} />
                        <button type="submit" style={{ marginLeft: 10 }}>
                            Mostrar
                        </button>
                    </form>
                    <div className="Mostrar__Numeros" style={{ marginTop: 20 }}>
                        {numbers.map((num, idx) => (
                            <span
                                key={idx}
                                style={{
                                    color: getColor(num),
                                    fontWeight: "bold",
                                    marginRight: 10,
                                    fontSize: 20,
                                }}
                            >
                                {num}
                            </span>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}


