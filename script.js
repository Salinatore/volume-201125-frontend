const backendUrl = "YOUR_BACKEND_URL"; 

document.getElementById("btn").addEventListener("click", async () => {
    document.getElementById("output").textContent = "Loading...";

    try {
        const res = await fetch(backendUrl);
        const data = await res.json();
        document.getElementById("output").textContent = JSON.stringify(data, null, 2);
    } catch (err) {
        document.getElementById("output").textContent = "Error: " + err.message;
    }
});
