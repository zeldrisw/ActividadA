import { Alumno } from "./typescript/alumno";
import { Arreglo } from "./typescript/arreglo";
import { Parametros } from "./typescript/parametros";
import { Suma } from "./typescript/suma";
import { Acumulador } from "./typescript/Acumulador";

function App() {
  return (
    <div className="mt-2">
      <h1>Ejercicios TypeScript - React</h1>
      <hr />

      <Parametros />
      <Suma />
      <Arreglo />
      <Alumno />
      <Acumulador />
    </div>
  );
}

export default App;
