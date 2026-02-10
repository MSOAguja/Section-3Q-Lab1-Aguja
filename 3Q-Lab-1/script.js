const exponential = 2.7183;

function calculateRateOfGrowth() {
    let initailpopulation = parseFloat(document.getElementById("input-initialpopulation").Value);
    let time = parseFloat(document.getElementById("input-time").Value);
    let solution = initailpopulation * exponential * time;

    let total = `The rate of growth is ${solution}.`;
    document.getElementById("result-rate").innerText = total;
}