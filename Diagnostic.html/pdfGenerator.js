// Local High-Fidelity PDF Serialization Engine Component
const PDFGenerator = {
    download: function(userData) {
        const element = document.getElementById('report-document-target');
        if (!element) return;

        // Configuration optimization for strict compliance with the 3-page structural design limit
        const options = {
            margin:         0.4,
            filename:       `${userData.org.replace(/[^a-z0-9]/gi, '_')}_Africa_Workforce_Readiness_Report.pdf`,
            image:          { type: 'jpeg', quality: 0.98 },
            html2canvas:    { scale: 2, useCORS: true, letterRendering: true },
            jsPDF:          { unit: 'in', format: 'letter', orientation: 'portrait' }
        };

        // Execute local async compile flow without introducing external cross-domain security network hops
        html2pdf().set(options).from(element).save();
    }
};