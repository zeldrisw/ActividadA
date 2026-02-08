const calcularAreaCuadrado = (lado: number): number => {
  return lado * lado;
};

export const Parametros = () => {
    const lado = 7;

return (
    <div>
        <h3>Área de un cuadrado</h3>
        <p>Lado: {lado}</p>
        <p>Área: {calcularAreaCuadrado(lado)}</p>
    </div>
    );
};
