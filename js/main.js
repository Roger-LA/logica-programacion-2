


function convertirTemperatura() {
    const temperatura = document.getElementById('celsiusInput');
    const resultado = document.getElementById('resultado');


    const entrada = temperatura.value;
    const celsius = Number(entrada);

    if (isNaN(celsius) || entrada === "") {
        resultado.innerHTML = `<p>Error: Dato no valido</p> `
    } else {

        const kelvin = celsius + 273.15;
        const fahrenheit = (celsius * (9 / 5)) + 32;

        resultado.innerHTML = `<p>Temperatura original: ${celsius} C</p>
                            <p> Grados Kelvin: ${kelvin.toFixed(2)} K</p>
                            <p> Grados Fahrenheit: ${fahrenheit.toFixed(2)} F</p>`;
    }
}