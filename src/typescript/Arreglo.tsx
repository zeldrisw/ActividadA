const arreglo: number[] = [5, 10, 15, 20, 25, 30, 35, 40, 45, 50];

const nuevoArreglo: number[] = arreglo.map((numero) => numero / 5);

export const Arreglo = () => {
    return (
    <div>
        <h3>Arreglo original</h3>
        <p>{arreglo.join(", ")}</p>

        <h3>Nuevo arreglo dividido para 5</h3>
        <p>{nuevoArreglo.join(", ")}</p>
    </div>
    );
};
