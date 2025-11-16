const meter = 1;
const gram = 1;
const celsius = 0;
const liter = 1;
const converter = [
    {
        type: 'Length',
        units: [
            {
                name: 'Kilometer',
                formula: 1000
            },
            {
                name: 'centimeter',
                formula: 0.01
            },
            {
                name: 'macrometer',
                formula: 0.001
            },
            {
                name: 'micrometer',
                formula: 0.0001
            },
            {
                name: 'meter',
                formula: 1
            },
        ]
    },
    {
        type: 'Weight',
        units: [
            {
                name: 'Kilogram',
                formula: 1000
            },
            {
                name: 'milligram',
                formula: 0.001
            },
            {
                name: 'metric ton',
                // formula: 0.000001
                formula: 1000000
            },
            {
                name: 'gram',
                formula: 1
            },
        ]
    },
    {
        type: 'Temperature',
        units: [
            {
                name: 'kelvin',
                formula: 273.15
            },
            {
                name: 'fahrenheit',
                formula: 32
            },
            {
                name: 'celsius',
                formula: 0
            },
        ]
    },
    {
        type: 'Volume',
        units: [
            {
                name: 'milliter',
                formula: 0.001
            },
            {
                name: 'cubic millimeter',
                formula: 0.000001
            },
            {
                name: 'cubic centimeter',
                formula: 0.001
            },
            {
                name: 'cubic meter',
                formula: 1000
            },
            {
                name: 'liter',
                formula: 1
            },
        ]
    },
]

function btnChanger(value) {
    let dropdown = document.getElementById('dropdown1')
    dropdown.innerText = value
    let dropdown2 = document.getElementById('dropdown2__ul')
    dropdown2.innerHTML = ''
    let dropdown3 = document.getElementById('dropdown3__ul')
    dropdown3.innerHTML = ''
    converter.forEach((element) => {
        if (element.type == value) {
            element.units.forEach((items) => {
                let li = document.createElement('li')
                let anchor = document.createElement('a')
                anchor.innerText = items.name
                anchor.classList.add('dropdown-item')
                anchor.addEventListener('click', btnChanger2)
                li.append(anchor)
                let li2 = document.createElement('li')
                let anchor2 = document.createElement('a')
                anchor2.innerText = items.name
                anchor2.classList.add('dropdown-item')
                anchor2.addEventListener('click', btnChanger3)
                li2.append(anchor2)
                dropdown2.append(li)
                dropdown3.append(li2)

            })
        }
    })
}

function btnChanger2(event) {
    let dropdown4 = document.getElementById('dropdown2')
    dropdown4.innerText = event.target.innerText
}
function btnChanger3(event) {
    let dropdown4 = document.getElementById('dropdown3')
    dropdown4.innerText = event.target.innerText
}

function convert() {
    let measure = document.getElementById('dropdown1').innerText

    let input = parseFloat(document.getElementById('input__unit').value)
    console.log(input)

    let mainUnit = document.getElementById('dropdown2').innerText

    // let allConvert = converter.find(item => item.type == 'Length').units.map(item => item.formula * input)

    let mainUnitFormula = converter.find((e) => {
        console.log(e.type + '==' + measure)
        return e.type == measure
    }).units.find((e) => {
        return e.name == mainUnit
    }).formula
    console.log(mainUnitFormula + 'main unit formula')

    if (measure == 'Temperature') {
        let standardUnit = toCelsius(input, mainUnit)
        let convertedUnit = document.getElementById('dropdown3').innerText

        let result = fromCelsius(standardUnit, convertedUnit)
        let output = document.getElementById('output__unit')
        output.value = result
        return result
    }

    let standardUnit = mainUnitFormula * input
    console.log(standardUnit)



    let convertedUnit = document.getElementById('dropdown3').innerText
    let convertedUnitFormula = converter.find((e) => {
        return e.type == measure
    }).units.find((e) => {
        return e.name == convertedUnit
    }).formula


    let result = standardUnit / convertedUnitFormula

    let output = document.getElementById('output__unit')
    output.value = result
    return result
}

// create a function for converting any temperature to celcius

function toCelsius(value, fromUnit) {
    if (fromUnit == 'kelvin') return value - 273.15
    else if (fromUnit == 'fahrenheit') return (value - 32) * 5 / 9
    return value
}
function fromCelsius(value, toUnit) {
    if (toUnit == 'kelvin') return value + 273.15
    else if (toUnit == 'fahrenheit') return (value * (9 / 5)) + 32
    return value
}