function hello() {
    alert("Namaste Nandini! 🎉");
}
document.querySelector(".form-box").addEventListener("submit", function(e) {
    e.preventDefault();

    let name = document.querySelector(".form-box input[type='text']").value;
    let phone = document.querySelector(".form-box input[type='number']").value;

    if(name === "" || phone === "") {
        alert("Please fill all details");
    } else {
        alert("Booking received " + name + "! हम जल्द संपर्क करेंगे 📞");

        console.log("New Booking:", {
            name: name,
            phone: phone
        });

        this.reset();
    }
});
let bookings = JSON.parse(localStorage.getItem("bookings")) || [];

document.getElementById("bookings").innerHTML =
bookings.map(b =>
`<p>👤 ${b.name} | 📞 ${b.phone}</p>`
).join("");