const token = localStorage.getItem('token');
const user = JSON.parse(localStorage.getItem('user'));

if (!token || !user) {
    window.location.href = '/login';
}

const nameInput = document.getElementById('name');
const phoneInput = document.getElementById('phone');
const cityInput = document.getElementById('city');
const pincodeInput = document.getElementById('pinCode');
const historySection = document.getElementById('historySection');

fetch('/api/profile', {
    headers: { Authorization: `Bearer ${token}` }
})
    .then(res => res.json())
    .then(data => {
        nameInput.value = data.name || '';
        phoneInput.value = data.phone || '';
        cityInput.value = data.city || '';
        pincodeInput.value = data.pinCode || '';

        loadHistory();
    });

document.getElementById('profileForm').addEventListener('submit', e => {
    e.preventDefault();

    fetch('/api/profile', {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({
            name: nameInput.value,
            phone: phoneInput.value,
            city: cityInput.value,
            pinCode: pincodeInput.value
        })
    })
        .then(res => res.json())
        .then(updatedUser => {
            localStorage.setItem('user', JSON.stringify(updatedUser));
            alert('Profile updated successfully');
        });
});

document.getElementById('downloadHistoryBtn').addEventListener('click', async () => {
    try {
        const res = await fetch('/api/profile/history/download', {
            headers: { Authorization: `Bearer ${token}` }
        });

        const data = await res.json();

        if (!res.ok) {
            alert(data.message || 'Unable to download history');
            return;
        }

        window.open(data.url, '_blank');

    } catch (err) {
        console.error(err);
        alert('Error downloading history');
    }
});


function loadHistory() {
    fetch('/api/profile/history', {
        headers: { Authorization: `Bearer ${token}` }
    })
        .then(res => res.json())
        .then(data => {
            historySection.innerHTML = `
                <h3>${user.role === 'donor' ? 'Donation History' : 'Donor History'}</h3>
            `;

            if (!data.length) {
                historySection.innerHTML += `
                    <p class="empty-history">
                        ${user.role === 'donor'
                        ? 'No past donations yet. Start donating to help people ❤️'
                        : 'No donors yet. Keep your profile updated to receive donations 🤝'}
                    </p>
                `;
                return;
            }

            data.forEach(item => {
                historySection.innerHTML += `
                    <div class="history-card">
                        <p><b>Place:</b> ${item.address}</p>
                        <p><b>Date:</b> ${new Date(item.date).toDateString()}</p>
                        <p><b>Food Plates:</b> ${item.foodPlates}</p>
                        <p><b>${user.role === 'donor' ? 'NGO' : 'Donor'}:</b>
                            ${user.role === 'donor'
                        ? item.ngo?.name
                        : item.donor?.name}
                        </p>
                        <p><b>Contact:</b>
                            ${user.role === 'donor'
                        ? item.ngo?.phone
                        : item.donor?.phone}
                        </p>
                    </div>
                `;
            });
        });
}

