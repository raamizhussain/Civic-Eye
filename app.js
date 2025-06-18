document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('issueForm');
    const imageInput = document.getElementById('image');
    const imagePreview = document.getElementById('imagePreview');
    const status = document.getElementById('status');
    const reportsList = document.getElementById('reportsList');

    // Handle image preview
    imageInput.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (e) => {
                imagePreview.innerHTML = `<img src="${e.target.result}" alt="Preview">`;
            };
            reader.readAsDataURL(file);
        }
    });

    // Handle form submission
    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        status.innerHTML = 'Submitting...';
        status.className = 'status';

        try {
            const formData = new FormData(form);
            
            // Get geolocation
            const position = await getCurrentPosition();
            formData.append('latitude', position.coords.latitude);
            formData.append('longitude', position.coords.longitude);

            const response = await fetch('/report', {
                method: 'POST',
                body: formData
            });

            const data = await response.json();

            if (response.ok) {
                status.innerHTML = 'Report submitted successfully!';
                status.className = 'status success';
                form.reset();
                imagePreview.innerHTML = '';
                loadReports(); // Refresh the reports list
            } else {
                throw new Error(data.message || 'Failed to submit report');
            }
        } catch (error) {
            status.innerHTML = `Error: ${error.message}`;
            status.className = 'status error';
        }
    });

    // Get current position
    function getCurrentPosition() {
        return new Promise((resolve, reject) => {
            if (!navigator.geolocation) {
                reject(new Error('Geolocation is not supported by your browser'));
            }
            navigator.geolocation.getCurrentPosition(resolve, reject);
        });
    }

    // Load and display reports
    async function loadReports() {
        try {
            const response = await fetch('/reports');
            const reports = await response.json();
            
            reportsList.innerHTML = reports.map(report => `
                <div class="report-item">
                    <h3>${report.title}</h3>
                    <p>${report.description}</p>
                    <div class="report-meta">
                        <strong>Category:</strong> ${report.category}<br>
                        <strong>Location:</strong> ${report.latitude}, ${report.longitude}<br>
                        <strong>Reported:</strong> ${new Date(report.createdAt).toLocaleString()}
                    </div>
                    ${report.imageUrl ? `<img src="${report.imageUrl}" alt="${report.title}">` : ''}
                </div>
            `).join('');
        } catch (error) {
            console.error('Error loading reports:', error);
        }
    }

    // Load reports when page loads
    loadReports();
}); 