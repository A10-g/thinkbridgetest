
document.addEventListener('DOMContentLoaded', function() {
    fetch('http://localhost:5000/api/invoice')
        .then(resp => {
            if (!resp.ok) {
                throw new Error(`Invoice request failed: ${resp.status} ${resp.statusText}`);
            }
            return resp.json();
        })
        .then(data => {
            if (!data.items || data.items.length === 0) {
                document.getElementById('invoice-container').textContent = 'No invoice items available.';
                return;
            }

            let html = '<ul>';
            data.items.forEach(item => {
                html += '<li>' + item.name + ' - $' + item.price.toFixed(2) + '</li>';
            });
            html += '</ul>';
            document.getElementById('invoice-container').innerHTML = html;
        })
        .catch(er => {
            console.error('Failed to load invoice:', er);
            document.getElementById('invoice-container').textContent = 'Unable to load invoice at this time.';
        });
});
