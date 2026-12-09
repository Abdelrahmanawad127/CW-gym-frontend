const plans = document.getElementById("plans");
const membership = document.getElementById("myMembership");
const checkIns = document.getElementById("checkIns");

window.getPlans = async function () {
    const response = await fetch(`${API}/plans`);
    const data = await response.json();

    if (!response.ok) {
        plans.innerHTML = `<p>${data.message}</p>`;
        return;
    }

    plans.innerHTML = data.data.map((plan) => `
        <div class="col-md-4 mb-3">
            <div class="card p-3">
                <h3>${plan.name}</h3>
                <p>Price: ${plan.price}</p>
                <p>Duration: ${plan.duration_months} months</p>

                <button
                    class="btn btn-success"
                    onclick="joinPlan(${plan.id})"
                >
                    Join Plan
                </button>
            </div>
        </div>
    `).join("");
};

window.joinPlan = async function (planId) {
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
    alert(data.message);
};

window.getMyMembership = async function () {
    const response = await fetch(`${API}/memberships/my`, {
        credentials: "include"
    });

    const data = await response.json();

    if (!response.ok) {
        membership.innerHTML = `<p>${data.message}</p>`;
        return;
    }

    membership.innerHTML = data.data.map((item) => `
        <div class="card p-3 mx-auto mb-3" style="max-width: 500px;">
            <h3>${item.plan_name}</h3>
            <p>Price: ${item.price}</p>
            <p>Start date: ${item.start_date}</p>
            <p>Expiry date: ${item.expiry_date}</p>
            <p>Status: ${item.status}</p>

            <button
                class="btn btn-warning mb-2"
                onclick="payMembership(${item.id})"
            >
                Pay Now
            </button>

            <button
                class="btn btn-success"
                onclick="checkIn()"
            >
                Check In
            </button>
        </div>
    `).join("");
};

window.payMembership = async function (membershipId) {
    const response = await fetch(`${API}/payments`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        credentials: "include",
        body: JSON.stringify({
            membership_id: membershipId
        })
    });

    const data = await response.json();
    alert(data.message);
};

window.checkIn = async function () {
    const response = await fetch(`${API}/check-ins`, {
        method: "POST",
        credentials: "include"
    });

    const data = await response.json();
    alert(data.message);
};

window.getMyCheckIns = async function () {
    const response = await fetch(`${API}/check-ins/my`, {
        credentials: "include"
    });

    const data = await response.json();

    if (!response.ok) {
        checkIns.innerHTML = `<p>${data.message}</p>`;
        return;
    }

    checkIns.innerHTML = `
        <h3>My Check-ins</h3>
        <p>Total check-ins: ${data.data.length}</p>
    `;
};

window.logout = async function () {
    await fetch(`${API}/auth/logout`, {
        method: "POST",
        credentials: "include"
    });

    window.location.href = "index.html";
};