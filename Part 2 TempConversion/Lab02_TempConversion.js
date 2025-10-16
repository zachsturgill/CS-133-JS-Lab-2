/*
Written by Zach Sturgill, 10/15/25
*/
function convertTempCtoF(value)
{
    let output = "";
    let tempFahrenheit = 0;
    let tempCelsius = parseFloat(value);

    if (!isNaN(tempCelsius))
    {
        tempFahrenheit = (9/5) * tempCelsius + 32;
        output = `<br>${tempCelsius.toFixed(1)}℃ equals ${tempFahrenheit.toFixed(1)}℉`; // using string interprolation I learned from C#
    }
    else
    {
        output = "<br> N/A <br>Invalid input. Please enter a valid number";
    }
    
    return output;
}

function convertTempFtoC(value)
{
    let output = "";
    let tempCelsius = 0;
    let tempFahrenheit = parseFloat(value);

    if (!isNaN(tempFahrenheit))
    {
        tempCelsius = (tempFahrenheit - 32) * 5/9;
        output = `<br>${tempFahrenheit.toFixed(1)}℉ equals ${tempCelsius.toFixed(1)}℃`;
    }
    else
    {
        output = "<br> N/A <br>Invalid input. Please enter a valid number";
    }

    return output;
}