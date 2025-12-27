const token = localStorage.getItem('token');
const user = JSON.parse(localStorage.getItem('user'));

const ngoCardsContainer = document.getElementById('ngoCards');
const donationCardsContainer = document.getElementById('donationCards');
const donationSection = document.getElementById('donationSection');

function renderNGOs(ngos) {
    ngoCardsContainer.innerHTML = '';
    ngos.forEach(ngo => {
        const card = document.createElement('div');
        card.classList.add('card');
        card.innerHTML = `
            <h3>${ngo.name}</h3>
            <p>Contact: ${ngo.phone} | Email: ${ngo.email}</p>
            <p>Address: ${ngo.city}, ${ngo.pinCode}</p>
            <p>Year Started: ${ngo.yearStarted}</p>
        `;
        ngoCardsContainer.appendChild(card);
    });
}

function renderDonations(donations) {
    donationCardsContainer.innerHTML = '';
    donations.forEach(donation => {
        const card = document.createElement('div');
        card.classList.add('card');
        card.innerHTML = `
            <h3>Donor: ${donation.donor.name}</h3>
            <p>Contact: ${donation.donor.phone}</p>
            <p>Address: ${donation.donor.city}, ${donation.donor.pinCode}</p>
            <p>Food Type: ${donation.foodType}</p>
            <p>Plates: ${donation.foodPlates}</p>
            <p>Available for: ${donation.availableHours} hours</p>
            <p>Delivery Option: ${donation.deliveryOption}</p>
            <button class="confirmBtn" data-id="${donation._id}">Confirm</button>
        `;
        donationCardsContainer.appendChild(card);
    });

    document.querySelectorAll('.confirmBtn').forEach(btn => {
        btn.addEventListener('click', async () => {
            const donationId = btn.dataset.id;
            const res = await fetch(`/api/index/confirm-donation/${donationId}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                }
            });

            const data = await res.json();
            if (res.ok) {
                alert('Donation confirmed!');
                loadDonations();
            } else {
                alert(data.message || 'Error confirming donation');
            }
        });
    });
}

async function loadDashboard() {
    const res = await fetch('/api/index/dashboard', {
        headers: token ? { 'Authorization': `Bearer ${token}` } : {}
    });

    const data = await res.json();

    if (data.ngos) {
        renderNGOs(data.ngos);
        donationSection.style.display = 'none';
    }

    if (data.donations) {
        donationSection.style.display = 'block';
        renderDonations(data.donations);
    }
}

loadDashboard();
