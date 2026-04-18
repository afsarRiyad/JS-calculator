const result = document.querySelector(".result");
const button = document.querySelectorAll(".button");

button.forEach((btn) => {
  btn.addEventListener("click", () => {
    let stringVal = "";
    let operators = [];
    let numbers = [];
    let opt = ["+", "-", "×", "÷", "="];
    let Bnum = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "0", "(", ')', "."];
    let lastChar = result.value[result.value.length - 1];

    let current = btn.textContent;

    if (current === "AC") {
      result.value = "";
      return;
    }

    if (current === "=") {
         if(result.value === '') return
         
      for (let i = 0; i < result.value.length; i++) {
        let chars = result.value[i];
        if (!isNaN(chars) || chars === ".") {
          stringVal += chars;
        } else {
          if (stringVal != "") {
            numbers.push(Number(stringVal));
            stringVal = "";
          }
          operators.push(chars);
        }
      }
      if (stringVal != "") {
        numbers.push(Number(stringVal));
      }
        for(let i = 0; i< operators.length; i++){
            if(operators[i] === '%'){
               let calc = numbers[i] / 100;
               numbers.splice(i, 1, calc);
               operators.splice(i, 1);
               i--
            }
        }
      for (let i = 0; i < operators.length; i++) {
        if (operators[i] === "÷") {
          let calc = numbers[i] / numbers[i + 1];
          numbers.splice(i, 2, calc);
          operators.splice(i, 1);
          i--;
          console.log(calc);
        }
      }
      for (let i = 0; i < operators.length; i++) {
        if (operators[i] === "×") {
          let calc = numbers[i] * numbers[i + 1];
          numbers.splice(i, 2, calc);
          operators.splice(i, 1);
          i--;
          console.log(calc);
        }
      }
      for (let i = 0; i < operators.length; i++) {
        let calc;
        if (operators[i] === "-") {
          calc = numbers[i] - numbers[i + 1];
        } else if (operators[i] === "+") {
          calc = numbers[i] + numbers[i + 1];
        }
        numbers.splice(i, 2, calc);
        operators.splice(i, 1);
        i--;
      }
      console.log(operators, numbers);
      result.value = numbers[0];
      return;
    }

    if (current == "( )") {
      if (result.value.includes("(")) {
        result.value += ")";
      } else {
        result.value += "(";
      }
      return;
    }

    if (result.value === "" && opt.includes(current)) {
      return;
    }

    if (isNaN(lastChar) && current === "%") return;

    if (lastChar === "%" && Bnum.includes(current)) return;

    if (lastChar === "%" && current === "%") {
      result.value = result.value.slice(0, -1) + current;
      return;
    }

    if (opt.includes(lastChar) && opt.includes(current)) {
      result.value = result.value.slice(0, -1) + current;
      return;
    }
    if (current === "<=") {
      result.value = result.value.slice(0, -1);
      return;
    }
    result.value += current;
  });
});
