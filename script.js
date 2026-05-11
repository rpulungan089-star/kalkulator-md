const display = document.getElementById("display");
const historyBox = document.getElementById("history");

let memory = 0;

/* Tambah angka/operator */
function appendValue(value){

  if(display.value === "0" && value !== "."){
    display.value = value;
  }else{
    display.value += value;
  }
}

/* Reset */
function clearDisplay(){

  display.value = "0";
}

/* Hapus satu */
function deleteLast(){

  display.value = display.value.slice(0,-1);

  if(display.value === ""){
    display.value = "0";
  }
}

/* Hitung */
function calculate(){

  try{

    let expression = display.value;

    // persen
    expression = expression.replace(/%/g,"/100");

    let result = eval(expression);

    // Perbaiki desimal panjang
    result = parseFloat(result.toFixed(10));

    if(isNaN(result) || result === undefined){

      display.value = "Error";

    }else{

      addHistory(expression + " = " + result);

      display.value = result;
    }

  }catch{

    display.value = "Error";
  }
}

/* Akar */
function squareRoot(){

  try{

    let result = Math.sqrt(eval(display.value));

    display.value = parseFloat(result.toFixed(10));

  }catch{

    display.value = "Error";
  }
}

/* History */
function addHistory(text){

  if(historyBox.innerHTML === "Belum ada riwayat"){
    historyBox.innerHTML = "";
  }

  let item = document.createElement("div");

  item.textContent = text;

  historyBox.prepend(item);
}

/* Memory */
function memoryAdd(){

  memory += Number(display.value);
}

function memorySubtract(){

  memory -= Number(display.value);
}

/* Dark mode */
function toggleTheme(){

  document.body.classList.toggle("light");
}

/* Keyboard */
document.addEventListener("keydown", function(event){

  const key = event.key;

  if("0123456789+-*/.".includes(key)){

    appendValue(key);
  }

  else if(key === "Enter"){

    calculate();
  }

  else if(key === "Backspace"){

    deleteLast();
  }

  else if(key === "Escape"){

    clearDisplay();
  }
});