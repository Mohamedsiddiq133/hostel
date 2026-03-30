let data = JSON.parse(localStorage.getItem("bookingData"));

let priceMap = {
    "Single": 500,
    "Double": 800,
    "Dormitory": 300
};

let checkin = new Date(data.checkin);
let checkout = new Date(data.checkout);

let days = (checkout - checkin) / (1000 * 60 * 60 * 24);
let total = days * priceMap[data.room];

document.getElementById("amount").innerText = total;

function payNow() {
    alert("Payment Successful ✅");

    document.getElementById("paymentSection").style.display = "none";
    document.getElementById("receipt").style.display = "block";

    document.getElementById("rid").innerText = "HB" + Math.floor(Math.random()*100000);
    document.getElementById("rname").innerText = data.name;
    document.getElementById("remail").innerText = data.email;
    document.getElementById("rroom").innerText = data.room;
    document.getElementById("rdays").innerText = days;
    document.getElementById("rtotal").innerText = total;
}