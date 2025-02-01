document.addEventListener("DOMContentLoaded", function() {
    function updateData() {
        fetch("get_data.php")
        .then(response => response.json())
        .then(data => {
            document.getElementById("temp").textContent = data.temperature + " °C";
            document.getElementById("hum").textContent = data.humidity + " %";
            document.getElementById("weight").textContent = data.weight + " kg";
            
            const alertList = document.getElementById("alert-list");
            alertList.innerHTML = "";
            if (data.alerts.length > 0) {
                data.alerts.forEach(alert => {
                    let li = document.createElement("li");
                    li.textContent = alert;
                    alertList.appendChild(li);
                });
            } else {
                alertList.innerHTML = "<li>Aucune alerte</li>";
            }
        });
    }

    setInterval(updateData, 5000);
});
