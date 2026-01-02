let seed = 1234;

function customRandom(min, max) {
    seed = (seed * 9301 + 49297) % 233280;
    let rnd = seed / 233280;
    let result = min + rnd * (max - min);
    return Number(result.toFixed(0));
}

function checkProbabilityTheory(count) {
    let evenCount = 0;
    let oddCount = 0;

    for (let i = 0; i < count; i++) {
        let randomNumber = customRandom(100, 1000);

        if (randomNumber % 2 === 0) {
            evenCount++;
        } else {
            oddCount++;
        }
    }

    let evenPercent = (evenCount / count) * 100;
    let oddPercent = (oddCount / count) * 100;

    console.log("Кількість згенерованих чисел: " + count);
    console.log("Парних чисел: " + evenCount);
    console.log("Не парних чисел: " + oddCount);
    console.log("Відсоток парних до не парних: " + evenPercent.toFixed(2) + "% / " + oddPercent.toFixed(2) + "%");
}

checkProbabilityTheory(1000);