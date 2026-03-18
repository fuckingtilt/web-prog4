async function send(retries = 3) {
    const weight = document.getElementById("weight").value;
    const height = document.getElementById("height").value;
    const resultDiv = document.getElementById("result");

    resultDiv.innerText = "Завантаження...";

    try {
        const response = await fetch(`/api?weight=${weight}&height=${height}`);
        const data = await response.json();

        if (data.bmi !== undefined) {

            let color = "black";

            if (data.status === "Норма") color = "green";
            else if (data.status === "Недовага") color = "orange";
            else color = "red";

            resultDiv.innerHTML =
                `<span style="color:${color}">
                    BMI: ${data.bmi} (${data.status})
                 </span>`;

        } else {
            resultDiv.innerText = "Помилка";
        }

    } catch (e) {
        if (retries > 0) {
            setTimeout(() => send(retries - 1), 1000);
        } else {
            resultDiv.innerText = "Сервер не відповідає";
        }
    }
}