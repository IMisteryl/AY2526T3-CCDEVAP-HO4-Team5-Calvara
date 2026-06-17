document.addEventListener("DOMContentLoaded", function() {
    
    // CHART 1: Overall Document Status (Pie Chart)
    const statusLabels = ['Pending', 'Approved', 'Rejected'];
    const statusData = [45, 180, 12]; 

    const ctxPie = document.getElementById('statusPieChart').getContext('2d');
    new Chart(ctxPie, {
        type: 'pie',
        data: {
            labels: statusLabels,
            datasets: [{
                data: statusData,
                backgroundColor: [
                    'rgba(255, 193, 7, 0.7)',  // Yellow/Warning for Pending
                    'rgba(40, 167, 69, 0.7)',  // Green/Success for Approved
                    'rgba(220, 53, 69, 0.7)'   // Red/Danger for Rejected
                ],
                borderWidth: 1
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false
        }
    });

    // CHART 2: System Actions Over Time (Area Chart)
    const daysOfWeek = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
    const actionsLogged = [42, 68, 85, 70, 55, 10, 4]; 

    const ctxArea = document.getElementById('actionsAreaChart').getContext('2d');
    new Chart(ctxArea, {
        type: 'line', 
        data: {
            labels: daysOfWeek,
            datasets: [{
                label: 'System Actions (Signatures, Routing)',
                data: actionsLogged,
                borderColor: 'rgba(54, 162, 235, 1)',
                backgroundColor: 'rgba(54, 162, 235, 0.2)', 
                fill: true,
                tension: 0.4 
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                y: { beginAtZero: true }
            }
        }
    });

    // CHART 3: Created vs Completed Trend (Mixed Chart)
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May'];
    const documentsCreated = [120, 155, 140, 210, 245];   
    const documentsCompleted = [95, 130, 125, 190, 220]; 

    const ctxMixed = document.getElementById('mixedTrendChart').getContext('2d');
    new Chart(ctxMixed, {
        type: 'bar', 
        data: {
            labels: months,
            datasets: [
                {
                    type: 'line',
                    label: 'Documents Completed',
                    data: documentsCompleted,
                    borderColor: 'rgba(75, 192, 192, 1)',
                    backgroundColor: 'rgba(75, 192, 192, 1)',
                    borderWidth: 2,
                    tension: 0.1
                },
                {
                    type: 'bar',
                    label: 'Documents Created',
                    data: documentsCreated,
                    backgroundColor: 'rgba(153, 102, 255, 0.6)',
                    borderColor: 'rgba(153, 102, 255, 1)',
                    borderWidth: 1
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                y: { beginAtZero: true }
            }
        }
    });
});