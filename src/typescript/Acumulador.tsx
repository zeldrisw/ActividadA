import { useState } from "react";

export const Acumulador = () => {
    const [contador, setContador] = useState<number>(0);

    const incrementar = () => {
        setContador(contador + 5);
};

    const disminuir = () => {
        setContador(contador - 5);
};


return (
    <div>
        <h3>{contador}</h3>

        <button onClick={incrementar}>+5</button>
        <button onClick={disminuir}>-5</button>
    </div>
    );
};
