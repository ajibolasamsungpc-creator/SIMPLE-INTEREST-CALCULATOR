function calculateSI() {

    let p = Number(document.getElementById("principal").value);
    let r = Number(document.getElementById("rate").value);
    let t = Number(document.getElementById("time").value);

    let si = (p * r * t) / 100;
    let amount = p + si;

    document.getElementById("si").innerHTML = si.toFixed(2);
    document.getElementById("amount").innerHTML = amount.toFixed(2);
}