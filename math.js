        function math_1(){
            let a = Number(document.getElementById("one").value); 
            let b = Number( document.getElementById("two").value);
            let c = a + b;
            document.getElementById("three").textContent = c;
        }
        function math_2(){
            let a = Number(document.getElementById("one").value); 
            let b = Number( document.getElementById("two").value);
            let c = a - b;
            document.getElementById("three").textContent = c;
        }
        function math_3(){
            let a = Number(document.getElementById("one").value); 
            let b = Number( document.getElementById("two").value);
            let c = a * b;
            document.getElementById("three").textContent = c;
        }
        function math_4(){
            let a = Number(document.getElementById("one").value); 
            let b = Number( document.getElementById("two").value);
            let c = a / b;
            document.getElementById("three").textContent = c;
        }