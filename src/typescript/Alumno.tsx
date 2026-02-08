interface Alumno {
    name: string;
    edad: number;
    calificacion: number;
}

const alumnos: Alumno[] = [
    {
    name: "Camila",
    edad: 19,
    calificacion: 10,
    },
    {
    name: "Nicolas",
    edad: 20,
    calificacion: 7,
    },
    {
    name: "Astrid",
    edad: 18,
    calificacion: 9,
    }
];

const calcularPromedio = (alumnos: Alumno[]): number => {
    let suma = 0;

    alumnos.forEach((alumno) => {
    suma += alumno.calificacion;
    });

    return suma / alumnos.length;
};

export const Alumno = () => {
    return (
        <div>
            <h3>Lista de Alumnos</h3>

        <ul>
            {alumnos.map((alumno) => (
                <li key={alumno.name}>
                {alumno.name} - {alumno.calificacion}
                </li>
            ))}
        </ul>

    <p>
        <strong>Promedio:</strong> {calcularPromedio(alumnos)}
    </p>
    </div>
);
};
