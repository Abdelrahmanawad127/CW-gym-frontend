async function getPlans() {
    const result = document.getElementById("result");

    result.innerHTML = "<p>Loading membership plans...</p>";

    try {
        const response = await fetch(`${API}/plans`, {
            method: "GET",
            credentials: "include"
        });

        const data = await response.json();

        if (!response.ok) {
            result.innerHTML = `<p>${data.message}</p>`;
            return;
        }

        result.innerHTML = "";

        data.data.forEach((plan) => {
            result.innerHTML += `
                <div class="col-md-4 mb-3">
                    <div class="card p-3">
                        <h3>${plan.name}</h3>
                        <p>Price: ${plan.price}</p>
                        <p>Duration: ${plan.duration_months} months</p>
                    </div>
                </div>
            `;
        });
    } catch (error) {
        result.innerHTML = `
            <p>Cannot connect to the backend.</p>
        `;

        console.error(error);
    }
}