const sumarArreglo = (arreglo: number[]): number => {
    let suma = 0;

    arreglo.forEach((numero) => {
    suma += numero;
    });

return suma;
};

export const Suma = () => {
    const numeros: number[] = [1, 2, 3, 4, 5];

return (
    <div>
        <h3>Suma de elementos del arreglo</h3>
        <p>Arreglo: {numeros.join(", ")}</p>
        <p>Resultado: {sumarArreglo(numeros)}</p>
    </div>
    );
};
