document.addEventListener('DOMContentLoaded', () => {
    const token = localStorage.getItem('token');
    const user = JSON.parse(localStorage.getItem('user'));


    if (!token || !user || user.role !== 'donor') {
        window.location.href = '/login';
        return;
    }

    const donorNameInput = document.getElementById('donorName');
    const contactInput = document.getElementById('contactDetails');
    const addressInput = document.getElementById('address');
    const donateForm = document.getElementById('donateForm');

    if (!donorNameInput || !contactInput || !addressInput || !donateForm) {
        console.error('Donate form elements missing in HTML');
        return;
    }


    donorNameInput.value = user.name || '';
    contactInput.value = user.phone || user.email || '';
    addressInput.value = `${user.city}, ${user.pinCode}`;

    donateForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        const donationData = {
            donorName: donorNameInput.value.trim() || 'Anonymous',
            contactDetails: contactInput.value.trim(),
            foodType: document.getElementById('foodType').value,
            availableHours: Number(document.getElementById('availableHours').value),
            foodPlates: Number(document.getElementById('foodPlates').value),
            deliveryOption: document.querySelector('input[name="deliveryOption"]:checked').value,
            address: addressInput.value.trim()
        };

        try {
            const res = await fetch('/api/donations', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${token}`
                },
                body: JSON.stringify(donationData)
            });

            const data = await res.json();

            if (!res.ok) {
                alert(data.message || 'Donation failed');
                return;
            }

            alert('🙏 Thank you! Your donation has been submitted.');
            window.location.href = '/home';

        } catch (err) {
            console.error(err);
            alert('Server error while submitting donation');
        }
    });
});
