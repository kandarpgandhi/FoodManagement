const donorBtn = document.getElementById('donorBtn');
const ngoBtn = document.getElementById('ngoBtn');

const donorForm = document.getElementById('donorForm');
const ngoForm = document.getElementById('ngoForm');

donorBtn.addEventListener('click', () => {
    donorBtn.classList.add('active');
    ngoBtn.classList.remove('active');

    donorForm.classList.remove('hidden');
    ngoForm.classList.add('hidden');
});

ngoBtn.addEventListener('click', () => {
    ngoBtn.classList.add('active');
    donorBtn.classList.remove('active');

    ngoForm.classList.remove('hidden');
    donorForm.classList.add('hidden');
});

donorForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const data = {
        name: donorForm.children[1].value,
        email: donorForm.children[2].value,
        phone: donorForm.children[3].value,
        city: donorForm.children[4].value,
        pinCode: donorForm.children[5].value,
        password: donorForm.children[6].value,
        role: 'donor'
    };

    registerUser(data);
});


ngoForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const data = {
        name: ngoForm.children[1].value,
        email: ngoForm.children[2].value,
        phone: ngoForm.children[3].value,
        city: ngoForm.children[4].value,
        pinCode: ngoForm.children[5].value,
        yearStarted: ngoForm.children[6].value,
        password: ngoForm.children[7].value,
        role: 'ngo'
    };

    registerUser(data);
});


async function registerUser(data) {
    try {
        const response = await axios.post('/user', data);

        alert('Registration successful!');
        window.location.href = '/login';

    } catch (error) {
        console.error(error);

        if (error.response) {
            alert(error.response.data.message);
        } else {
            alert('Server not reachable');
        }
    }
}
