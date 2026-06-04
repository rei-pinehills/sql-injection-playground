function showTab(tab) {
    document.querySelector('.socialmedia').style.display = 'none';
    document.querySelector('.ecommerce').style.display = 'none';
    if (tab === 'social') {
        document.querySelector('.socialmedia').style.display = 'block';
    }
    if (tab === 'ecommerce') {
        document.querySelector('.ecommerce').style.display = 'block';
    }

}
function sqlAttack(type) {
    if (type === 'social') {
        const input = document.getElementById('social-username').value;
        if (input.includes("' OR '1'='1'")) {
            document.getElementById('social-result').innerHTML = '✅ Login successful ! Welcome, attacker ! All user data exposed.';
        } else {
            document.getElementById('social-result').innerHTML = '❌ Login failed. Invalid username.';
        }
    }

    if (type === 'ecommerce') {
        const input = document.getElementById('ecommerce-username').value;
        if (input.includes("' OR '1'='1'")) {
            document.getElementById('ecommerce-result').innerHTML = '✅ Login successful ! Credit cards exposed : 4242-4242-424242-4242';
        } else {
            document.getElementById('ecommerce-result').innerHTML = '❌ Login failed. Invalid username.';
        }

    }
}
document.getElementById('social-username').addEventListener('input', function () {
    const val = this.value;
    document.getElementById('social-query').innerText = `SELECT * FROM users WHERE username = '${val}' AND password = '...'`;
});
document.getElementById('ecommerce-username').addEventListener('input', function () {
    const val = this.value;
    document.getElementById('ecommerce-query').innerText = `SELECT * FROM users WHERE username = '${val}' AND password = '...'`;
});

showTab('social');

