# Calculator-Odin

Calculadora hecha con **HTML, CSS y JavaScript**, como proyecto final de Foundations de [The Odin Project](https://www.theodinproject.com/).

## Qué puede hacer

- Sumar, restar, multiplicar y dividir.
- Encadenar operaciones de a un par por vez (`12 + 7 - 1 =` da `18`).
- Reemplazar el operador si se aprieta otro seguido (`5 + -` queda `5 -`).
- Redondear los resultados a dos decimales.
- Mostrar un mensaje de error al dividir por 0. Después hay que ingresar un número nuevo.
- Limitar lo que se escribe a 12 dígitos para que no se desborde la pantalla.
- Reiniciar todo con el botón `C`.

## Cómo probarla

Abrí `index.html` en el navegador.

## Problemas y decisiones

### El problema del `0`

Con un resultado `0`, la calculadora lo trataba como vacío, porque en JavaScript `0 == ""` es verdadero.

**Solución:** usar `===`, que no convierte tipos.

### Redondeo al calcular

Redondeo cada resultado a dos decimales en el momento de calcularlo.

- **Motivo:** es más simple de implementar.
- **Consecuencia:** en cadenas como `1 / 3 x 3` se acumula el error de redondeo (da `0.99`).
- **Mejora posible:** guardar el valor exacto y redondear solo al mostrar.

## Pendiente

- Botón de coma para escribir decimales.
- Botón para borrar un dígito.
- Soporte de teclado.