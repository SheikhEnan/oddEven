document.querySelector('button').addEventListener('click', function() {
    const input = document.getElementById('number');
    const val = parseInt(input.value);

    if (isNaN(val)) {
        alert("Prothome ekta number likhun!");
        return;
    }

   
    let type = (val % 2 === 0) ? "Even" : "Odd";

   
    let isPrime = true;
    if (val <= 1) isPrime = false;
    for (let i = 2; i <= Math.sqrt(val); i++) {
        if (val % i === 0) {
            isPrime = false;
            break;
        }
    }

    let primeResult = isPrime ? "Prime" : "Not Prime";

   
    alert("Number is: " + type + " and " + primeResult);
});