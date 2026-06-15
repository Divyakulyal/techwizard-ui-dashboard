// ===== CANVAS CHARTS =====
// Simple, lightweight canvas-based charts without external dependencies

function createBarChart(canvasId, data, labels, color) {
    const canvas = document.getElementById(canvasId);
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    const dpr = window.devicePixelRatio || 1;

    // Set canvas size
    const rect = canvas.parentElement.getBoundingClientRect();
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    canvas.style.width = rect.width + 'px';
    canvas.style.height = rect.height + 'px';
    ctx.scale(dpr, dpr);

    const width = rect.width;
    const height = rect.height;
    const padding = { top: 30, right: 20, bottom: 40, left: 50 };
    const chartWidth = width - padding.left - padding.right;
    const chartHeight = height - padding.top - padding.bottom;

    const maxValue = Math.max(...data) * 1.1;
    const barWidth = (chartWidth / data.length) * 0.6;
    const barSpacing = (chartWidth / data.length) * 0.4;

    // Clear canvas
    ctx.clearRect(0, 0, width, height);

    // Draw grid lines
    ctx.strokeStyle = getComputedStyle(document.documentElement).getPropertyValue('--border-color').trim() || '#334155';
    ctx.lineWidth = 1;
    ctx.setLineDash([4, 4]);

    for (let i = 0; i <= 5; i++) {
        const y = padding.top + (chartHeight / 5) * i;
        ctx.beginPath();
        ctx.moveTo(padding.left, y);
        ctx.lineTo(width - padding.right, y);
        ctx.stroke();

        // Y-axis labels
        ctx.fillStyle = getComputedStyle(document.documentElement).getPropertyValue('--text-muted').trim() || '#64748b';
        ctx.font = '11px Inter, sans-serif';
        ctx.textAlign = 'right';
        const value = Math.round(maxValue - (maxValue / 5) * i);
        ctx.fillText(value, padding.left - 10, y + 4);
    }

    ctx.setLineDash([]);

    // Draw bars with animation
    let animationProgress = 0;

    function animate() {
        animationProgress += 0.02;
        if (animationProgress > 1) animationProgress = 1;

        // Clear only chart area
        ctx.clearRect(padding.left, padding.top, chartWidth, chartHeight);

        // Redraw grid
        ctx.strokeStyle = getComputedStyle(document.documentElement).getPropertyValue('--border-color').trim() || '#334155';
        ctx.lineWidth = 1;
        ctx.setLineDash([4, 4]);
        for (let i = 0; i <= 5; i++) {
            const y = padding.top + (chartHeight / 5) * i;
            ctx.beginPath();
            ctx.moveTo(padding.left, y);
            ctx.lineTo(width - padding.right, y);
            ctx.stroke();
        }
        ctx.setLineDash([]);

        // Draw bars
        data.forEach((value, index) => {
            const barHeight = (value / maxValue) * chartHeight * animationProgress;
            const x = padding.left + (barWidth + barSpacing) * index + barSpacing / 2;
            const y = padding.top + chartHeight - barHeight;

            // Bar gradient
            const gradient = ctx.createLinearGradient(0, y, 0, y + barHeight);
            gradient.addColorStop(0, color);
            gradient.addColorStop(1, color + '80');

            // Rounded top corners
            ctx.fillStyle = gradient;
            ctx.beginPath();
            const radius = 6;
            ctx.moveTo(x + radius, y);
            ctx.lineTo(x + barWidth - radius, y);
            ctx.quadraticCurveTo(x + barWidth, y, x + barWidth, y + radius);
            ctx.lineTo(x + barWidth, y + barHeight);
            ctx.lineTo(x, y + barHeight);
            ctx.lineTo(x, y + radius);
            ctx.quadraticCurveTo(x, y, x + radius, y);
            ctx.closePath();
            ctx.fill();

            // Value label on top
            if (animationProgress > 0.8) {
                ctx.fillStyle = getComputedStyle(document.documentElement).getPropertyValue('--text-primary').trim() || '#f1f5f9';
                ctx.font = 'bold 12px Inter, sans-serif';
                ctx.textAlign = 'center';
                ctx.globalAlpha = (animationProgress - 0.8) * 5;
                ctx.fillText(value, x + barWidth / 2, y - 8);
                ctx.globalAlpha = 1;
            }

            // X-axis labels
            ctx.fillStyle = getComputedStyle(document.documentElement).getPropertyValue('--text-muted').trim() || '#64748b';
            ctx.font = '11px Inter, sans-serif';
            ctx.textAlign = 'center';
            ctx.fillText(labels[index], x + barWidth / 2, height - 15);
        });

        if (animationProgress < 1) {
            requestAnimationFrame(animate);
        }
    }

    animate();
}

function createDoughnutChart(canvasId, data, labels, colors) {
    const canvas = document.getElementById(canvasId);
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    const dpr = window.devicePixelRatio || 1;

    const rect = canvas.parentElement.getBoundingClientRect();
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    canvas.style.width = rect.width + 'px';
    canvas.style.height = rect.height + 'px';
    ctx.scale(dpr, dpr);

    const width = rect.width;
    const height = rect.height;
    const centerX = width / 2;
    const centerY = height / 2;
    const radius = Math.min(width, height) / 2 - 40;
    const innerRadius = radius * 0.6;

    const total = data.reduce((a, b) => a + b, 0);

    let animationProgress = 0;

    function animate() {
        animationProgress += 0.015;
        if (animationProgress > 1) animationProgress = 1;

        ctx.clearRect(0, 0, width, height);

        let currentAngle = -Math.PI / 2;

        data.forEach((value, index) => {
            const sliceAngle = (value / total) * 2 * Math.PI * animationProgress;
            const endAngle = currentAngle + sliceAngle;

            // Draw slice
            ctx.beginPath();
            ctx.arc(centerX, centerY, radius, currentAngle, endAngle);
            ctx.arc(centerX, centerY, innerRadius, endAngle, currentAngle, true);
            ctx.closePath();
            ctx.fillStyle = colors[index];
            ctx.fill();

            // White border between slices
            ctx.strokeStyle = getComputedStyle(document.documentElement).getPropertyValue('--bg-card').trim() || '#1e293b';
            ctx.lineWidth = 3;
            ctx.stroke();

            currentAngle = endAngle;
        });

        // Center text
        if (animationProgress > 0.5) {
            ctx.globalAlpha = (animationProgress - 0.5) * 2;
            ctx.fillStyle = getComputedStyle(document.documentElement).getPropertyValue('--text-primary').trim() || '#f1f5f9';
            ctx.font = 'bold 24px Inter, sans-serif';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(total, centerX, centerY - 8);

            ctx.fillStyle = getComputedStyle(document.documentElement).getPropertyValue('--text-muted').trim() || '#64748b';
            ctx.font = '12px Inter, sans-serif';
            ctx.fillText('Total', centerX, centerY + 12);
            ctx.globalAlpha = 1;
        }

        // Legend
        if (animationProgress > 0.7) {
            ctx.globalAlpha = (animationProgress - 0.7) * 3.33;
            const legendY = height - 20;
            const legendSpacing = width / (labels.length + 1);

            labels.forEach((label, index) => {
                const x = legendSpacing * (index + 1);

                // Color dot
                ctx.beginPath();
                ctx.arc(x - 30, legendY, 5, 0, 2 * Math.PI);
                ctx.fillStyle = colors[index];
                ctx.fill();

                // Label
                ctx.fillStyle = getComputedStyle(document.documentElement).getPropertyValue('--text-secondary').trim() || '#94a3b8';
                ctx.font = '11px Inter, sans-serif';
                ctx.textAlign = 'left';
                ctx.fillText(label, x - 20, legendY + 4);

                // Percentage
                const percent = Math.round((data[index] / total) * 100);
                ctx.fillStyle = getComputedStyle(document.documentElement).getPropertyValue('--text-primary').trim() || '#f1f5f9';
                ctx.font = 'bold 11px Inter, sans-serif';
                ctx.fillText(percent + '%', x - 20, legendY + 18);
            });
            ctx.globalAlpha = 1;
        }

        if (animationProgress < 1) {
            requestAnimationFrame(animate);
        }
    }

    animate();
}

// ===== INITIALIZE CHARTS =====
function initCharts() {
    // Activity Chart (Bar Chart)
    const activityData = [45, 62, 38, 75, 52, 88, 65, 42, 70, 55, 48, 80];
    const activityLabels = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

    createBarChart('activityChart', activityData, activityLabels, '#6366f1');

    // Tech Stack Chart (Doughnut Chart)
    const techData = [35, 25, 20, 12, 8];
    const techLabels = ['React', 'Vue', 'Angular', 'Svelte', 'Other'];
    const techColors = ['#6366f1', '#10b981', '#ef4444', '#f59e0b', '#8b5cf6'];

    createDoughnutChart('techChart', techData, techLabels, techColors);
}

// Initialize charts when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    // Delay slightly to ensure layout is complete
    setTimeout(initCharts, 300);
});

// Re-render charts on window resize
let resizeTimeout;
window.addEventListener('resize', () => {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(initCharts, 250);
});
