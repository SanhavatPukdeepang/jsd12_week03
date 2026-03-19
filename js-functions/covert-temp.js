import readline from 'readline'; 


function celsiusToFahrenheit(celsius){
  return (celsius * 9/5) + 32;
}

function fahrenheitToCelsius(f) {
  return (f - 32) * 5/9;
}

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

rl.question("Enter your temperature: ", function (tempInput) {
  const temp = parseFloat(tempInput);
  
  rl.question("Enter unit (C or F): ", function (unitInput) {
    const unit = unitInput.trim().toUpperCase();
    
    let result;
    
    // ส่วนที่ในภาพเป็น if() ว่างอยู่ ผมเติมให้ครับ:
    if (unit === "C") {
      result = (temp * 9/5) + 32;
      console.log(`${temp}°C is equal to ${result.toFixed(2)}°F`);
    } else if (unit === "F") {
      result = (temp - 32) * 5/9;
      console.log(`${temp}°F is equal to ${result.toFixed(2)}°C`);
    } else {
      console.log("Invalid unit! Please enter C or F.");
    }

    rl.close();
  });
});