window.getPlans = async function () {
    try {
        const response = await fetch(`${API}/plans`, {
            credentials: "include"
        });

        const data = await response.json();

        const plansDiv = document.getElementById("plans");

        if (!response.ok) {
            plansDiv.innerHTML = `<p>${data.message}</p>`;
            return;
        }

        plansDiv.innerHTML = "";

        if (data.data.length === 0) {
            plansDiv.innerHTML = `
                <p class="text-muted">
                    No membership plans are available yet.
                </p>
            `;
            return;
        }

        data.data.forEach((plan) => {
            plansDiv.innerHTML += `
                <div class="col-md-4 mb-3">
                    <div class="card p-3">
                        <h3>${plan.name}</h3>

                        <p>Price: ${plan.price}</p>

                        <p>Duration: ${plan.duration_months} months</p>

                        <button
                            class="btn btn-success mt-2"
                            onclick="joinPlan(${plan.id})"
                        >
                            Join Plan
                        </button>
                    </div>
                </div>
            `;
        });
    } catch (error) {
        console.error(error);

        document.getElementById("plans").innerHTML =
            "<p>Could not connect to the backend.</p>";
    }
};

window.joinPlan = async function (planId) {
    try {
        const response = await fetch(`${API}/memberships`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            credentials: "include",
            body: JSON.stringify({
                plan_id: planId
            })
        });

        const data = await response.json();

        if (!response.ok) {
            alert(data.message);
            return;
        }

        alert("Membership created successfully");
    } catch (error) {
        console.error(error);
        alert("Could not connect to the backend");
    }
};

window.logout = async function () {
    await fetch(`${API}/auth/logout`, {
        method: "POST",
        credentials: "include"
    });

    window.location.href = "index.html";
};