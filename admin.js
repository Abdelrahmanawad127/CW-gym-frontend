const plans = document.getElementById("plans");
const message = document.getElementById("message");

async function loadPlans() {
    const response = await fetch(`${API}/plans`, {
        credentials: "include"
    });

    const data = await response.json();

    if (!response.ok) {
        message.textContent = data.message;
        return;
    }

    plans.innerHTML = data.data.map(plan => `
        <div class="col-md-4 mb-3">
            <div class="card p-3 text-center">
                <h3>${plan.name}</h3>
                <p>Price: ${plan.price}</p>
                <p>Duration: ${plan.duration_months} months</p>
            </div>
        </div>
    `).join("");
}

document.getElementById("planForm").addEventListener("submit", async event => {
    event.preventDefault();

    const response = await fetch(`${API}/plans`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        credentials: "include",
        body: JSON.stringify({
            name: name.value,
            price: price.value,
            duration_months: duration.value
        })
    });

    const data = await response.json();
    message.textContent = data.message;

    if (response.ok) {
        event.target.reset();
        loadPlans();
    }
});

async function logout() {
    await fetch(`${API}/auth/logout`, {
        method: "POST",
        credentials: "include"
    });

    location.href = "index.html";
}

loadPlans();