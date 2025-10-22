// Microsoft KPI Dashboard Application

// Data Storage
const dashboardData = {
  strategic_kpis: [
    {
      category: "Azure Revenue",
      unit: "$B",
      fy2025_current: 75,
      fy2025_target: 80,
      fy2026_projection: 95,
      fy2027_projection: 115,
      status: "On Track"
    },
    {
      category: "YoY Growth Rate",
      unit: "%",
      fy2025_current: 34,
      fy2025_target: 32,
      fy2026_projection: 28,
      fy2027_projection: 21,
      status: "Exceeding"
    },
    {
      category: "Market Share",
      unit: "%",
      fy2025_current: 25,
      fy2025_target: 26,
      fy2026_projection: 27,
      fy2027_projection: 28,
      status: "On Track"
    },
    {
      category: "Fortune 500 Penetration",
      unit: "%",
      fy2025_current: 85,
      fy2025_target: 90,
      fy2026_projection: 92,
      fy2027_projection: 95,
      status: "Needs Push"
    },
    {
      category: "Copilot Organizations",
      unit: "K",
      fy2025_current: 230,
      fy2025_target: 300,
      fy2026_projection: 450,
      fy2027_projection: 650,
      status: "On Track"
    }
  ],
  
  financial_trajectory: [
    {
      fiscal_year: "FY2024",
      total_revenue: 245.1,
      azure_revenue: 68.0,
      ai_services: 10.5,
      copilot: 0.8,
      operating_income: 105.4,
      net_income: 88.1,
      operating_margin: 43.0
    },
    {
      fiscal_year: "FY2025",
      total_revenue: 280.5,
      azure_revenue: 75.0,
      ai_services: 13.2,
      copilot: 2.4,
      operating_income: 120.6,
      net_income: 101.0,
      operating_margin: 43.0
    },
    {
      fiscal_year: "FY2026",
      total_revenue: 318.4,
      azure_revenue: 95.0,
      ai_services: 18.5,
      copilot: 5.6,
      operating_income: 143.3,
      net_income: 118.7,
      operating_margin: 45.0
    },
    {
      fiscal_year: "FY2027",
      total_revenue: 358.2,
      azure_revenue: 115.0,
      ai_services: 26.8,
      copilot: 9.2,
      operating_income: 164.9,
      net_income: 136.4,
      operating_margin: 46.0
    }
  ],
  
  operational_metrics: [
    {
      metric: "Copilot Active Users",
      unit: "M users",
      q4_fy2025: 12.5,
      q4_fy2026: 38.0,
      q4_fy2027: 55.0,
      priority: "Critical"
    },
    {
      metric: "Azure Uptime",
      unit: "%",
      q4_fy2025: 99.92,
      q4_fy2026: 99.96,
      q4_fy2027: 99.97,
      priority: "Critical"
    },
    {
      metric: "Security Incidents",
      unit: "Count/Month",
      q4_fy2025: 100,
      q4_fy2026: 50,
      q4_fy2027: 30,
      priority: "Critical"
    },
    {
      metric: "Customer NPS",
      unit: "Score",
      q4_fy2025: 42,
      q4_fy2026: 52,
      q4_fy2027: 55,
      priority: "High"
    },
    {
      metric: "Employee Productivity Gain",
      unit: "%",
      q4_fy2025: 10,
      q4_fy2026: 15,
      q4_fy2027: 18,
      priority: "High"
    }
  ]
};

// Chart instances
let revenueChart = null;
let aiPerformanceChart = null;

// Initialize Dashboard
document.addEventListener('DOMContentLoaded', function() {
  initializeTabs();
  initializeCharts();
  initializeInteractivity();
  initializeCircularProgress();
  console.log('Microsoft KPI Dashboard initialized');
});

// Tab Navigation
function initializeTabs() {
  const tabButtons = document.querySelectorAll('.tab-btn');
  const tabContents = document.querySelectorAll('.tab-content');
  
  tabButtons.forEach(button => {
    button.addEventListener('click', function() {
      const targetTab = this.getAttribute('data-tab');
      
      // Remove active class from all buttons and contents
      tabButtons.forEach(btn => btn.classList.remove('active'));
      tabContents.forEach(content => content.classList.remove('active'));
      
      // Add active class to clicked button and corresponding content
      this.classList.add('active');
      document.getElementById(targetTab).classList.add('active');
      
      // Reinitialize charts if switching to financial tab
      if (targetTab === 'financial') {
        setTimeout(() => {
          initializeCharts();
        }, 100);
      }
    });
  });
}

// Initialize Charts
function initializeCharts() {
  initializeRevenueChart();
  initializeAIPerformanceChart();
}

function initializeRevenueChart() {
  const ctx = document.getElementById('revenueChart');
  if (!ctx) return;
  
  // Destroy existing chart if it exists
  if (revenueChart) {
    revenueChart.destroy();
  }
  
  const data = {
    labels: ['FY2024', 'FY2025', 'FY2026', 'FY2027'],
    datasets: [
      {
        label: 'Total Revenue ($B)',
        data: [245.1, 280.5, 318.4, 358.2],
        borderColor: '#0078D4',
        backgroundColor: 'rgba(0, 120, 212, 0.1)',
        fill: true,
        tension: 0.4
      },
      {
        label: 'Azure Revenue ($B)',
        data: [68.0, 75.0, 95.0, 115.0],
        borderColor: '#00BCF2',
        backgroundColor: 'rgba(0, 188, 242, 0.1)',
        fill: true,
        tension: 0.4
      },
      {
        label: 'AI Services ($B)',
        data: [10.5, 13.2, 18.5, 26.8],
        borderColor: '#40E0FF',
        backgroundColor: 'rgba(64, 224, 255, 0.1)',
        fill: true,
        tension: 0.4
      },
      {
        label: 'Copilot ($B)',
        data: [0.8, 2.4, 5.6, 9.2],
        borderColor: '#005A9E',
        backgroundColor: 'rgba(0, 90, 158, 0.1)',
        fill: true,
        tension: 0.4
      }
    ]
  };
  
  const config = {
    type: 'line',
    data: data,
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        title: {
          display: true,
          text: 'Revenue Trajectory FY2024-2027',
          font: {
            size: 16,
            weight: 'bold'
          },
          color: '#323130'
        },
        legend: {
          position: 'top',
          labels: {
            usePointStyle: true,
            font: {
              size: 12
            }
          }
        },
        tooltip: {
          mode: 'index',
          intersect: false,
          backgroundColor: 'rgba(50, 49, 48, 0.9)',
          titleColor: '#FFFFFF',
          bodyColor: '#FFFFFF',
          borderColor: '#0078D4',
          borderWidth: 1,
          callbacks: {
            label: function(context) {
              return `${context.dataset.label}: $${context.parsed.y}B`;
            }
          }
        }
      },
      scales: {
        x: {
          display: true,
          title: {
            display: true,
            text: 'Fiscal Year',
            font: {
              weight: 'bold'
            }
          },
          grid: {
            color: 'rgba(0, 0, 0, 0.05)'
          }
        },
        y: {
          display: true,
          title: {
            display: true,
            text: 'Revenue (Billions USD)',
            font: {
              weight: 'bold'
            }
          },
          grid: {
            color: 'rgba(0, 0, 0, 0.05)'
          },
          ticks: {
            callback: function(value) {
              return '$' + value + 'B';
            }
          }
        }
      },
      interaction: {
        mode: 'nearest',
        axis: 'x',
        intersect: false
      }
    }
  };
  
  revenueChart = new Chart(ctx, config);
}

function initializeAIPerformanceChart() {
  const ctx = document.getElementById('aiPerformanceChart');
  if (!ctx) return;
  
  // Destroy existing chart if it exists
  if (aiPerformanceChart) {
    aiPerformanceChart.destroy();
  }
  
  const data = {
    labels: ['Foundation Models', 'API Calls/Day (M)', 'GitHub Copilot Users (M)'],
    datasets: [
      {
        label: 'Current (FY2025)',
        data: [1700, 850, 1.3],
        backgroundColor: '#0078D4',
        borderColor: '#005A9E',
        borderWidth: 1
      },
      {
        label: 'Target (FY2027)',
        data: [2800, 2400, 4.5],
        backgroundColor: '#00BCF2',
        borderColor: '#0078D4',
        borderWidth: 1
      }
    ]
  };
  
  const config = {
    type: 'bar',
    data: data,
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        title: {
          display: true,
          text: 'AI Platform Performance Metrics',
          font: {
            size: 16,
            weight: 'bold'
          },
          color: '#323130'
        },
        legend: {
          position: 'top',
          labels: {
            usePointStyle: true,
            font: {
              size: 12
            }
          }
        },
        tooltip: {
          backgroundColor: 'rgba(50, 49, 48, 0.9)',
          titleColor: '#FFFFFF',
          bodyColor: '#FFFFFF',
          borderColor: '#0078D4',
          borderWidth: 1,
          callbacks: {
            label: function(context) {
              const label = context.dataset.label;
              const value = context.parsed.y;
              const metric = context.label;
              
              if (metric.includes('API Calls')) {
                return `${label}: ${value}M calls/day`;
              } else if (metric.includes('Users')) {
                return `${label}: ${value}M users`;
              } else {
                return `${label}: ${value} models`;
              }
            }
          }
        }
      },
      scales: {
        x: {
          display: true,
          grid: {
            color: 'rgba(0, 0, 0, 0.05)'
          }
        },
        y: {
          display: true,
          title: {
            display: true,
            text: 'Count/Volume',
            font: {
              weight: 'bold'
            }
          },
          grid: {
            color: 'rgba(0, 0, 0, 0.05)'
          }
        }
      }
    }
  };
  
  aiPerformanceChart = new Chart(ctx, config);
}

// Initialize Interactivity
function initializeInteractivity() {
  // Summary card click handlers
  const summaryCards = document.querySelectorAll('.summary-card');
  summaryCards.forEach(card => {
    card.addEventListener('click', function() {
      const metric = this.getAttribute('data-metric');
      highlightRelatedMetrics(metric);
    });
  });
  
  // Year selector change handler
  const yearSelector = document.getElementById('yearSelector');
  if (yearSelector) {
    yearSelector.addEventListener('change', function() {
      updateDataForYear(this.value);
    });
  }
  
  // Add hover tooltips
  addHoverTooltips();
}

function highlightRelatedMetrics(metric) {
  // Remove existing highlights
  document.querySelectorAll('.highlight').forEach(el => {
    el.classList.remove('highlight');
  });
  
  // Add highlight class to related elements
  const relatedElements = document.querySelectorAll(`[data-metric="${metric}"]`);
  relatedElements.forEach(el => {
    el.classList.add('highlight');
  });
  
  // Show notification
  showNotification(`Highlighted metrics related to ${metric.replace('-', ' ').toUpperCase()}`);
}

function addHoverTooltips() {
  const metricCards = document.querySelectorAll('.metric-card, .summary-card');
  
  metricCards.forEach(card => {
    card.addEventListener('mouseenter', function() {
      const tooltip = createTooltip(this);
      if (tooltip) {
        document.body.appendChild(tooltip);
        positionTooltip(tooltip, this);
      }
    });
    
    card.addEventListener('mouseleave', function() {
      const tooltip = document.querySelector('.chart-tooltip');
      if (tooltip) {
        tooltip.remove();
      }
    });
  });
}

function createTooltip(element) {
  const metric = element.getAttribute('data-metric');
  if (!metric) return null;
  
  const tooltip = document.createElement('div');
  tooltip.className = 'chart-tooltip show';
  
  // Get tooltip content based on metric
  const tooltipContent = getTooltipContent(metric);
  tooltip.innerHTML = tooltipContent;
  
  return tooltip;
}

function getTooltipContent(metric) {
  const tooltipData = {
    'azure-revenue': 'Azure cloud services revenue including compute, storage, and networking services',
    'ai-services': 'Revenue from AI and cognitive services including OpenAI partnership',
    'copilot': 'Revenue from Microsoft Copilot across all products and services',
    'market-share': 'Microsoft\'s share of the global cloud infrastructure market'
  };
  
  return tooltipData[metric] || 'Detailed metric information';
}

function positionTooltip(tooltip, element) {
  const rect = element.getBoundingClientRect();
  tooltip.style.left = `${rect.left + rect.width / 2}px`;
  tooltip.style.top = `${rect.top - 40}px`;
  tooltip.style.transform = 'translateX(-50%)';
}

function updateDataForYear(year) {
  console.log(`Updating dashboard data for ${year}`);
  
  // Update summary cards based on selected year
  const summaryCards = document.querySelectorAll('.summary-card');
  summaryCards.forEach(card => {
    updateCardForYear(card, year);
  });
  
  showNotification(`Dashboard updated for ${year.toUpperCase()}`);
}

function updateCardForYear(card, year) {
  const metric = card.getAttribute('data-metric');
  const kpiData = dashboardData.strategic_kpis.find(kpi => 
    kpi.category.toLowerCase().replace(/\s+/g, '-').includes(metric.split('-')[0])
  );
  
  if (!kpiData) return;
  
  const currentValue = card.querySelector('.current-value');
  const targetSpan = card.querySelector('.target');
  
  if (currentValue && targetSpan && kpiData[`${year}_projection`]) {
    const newValue = kpiData[`${year}_projection`];
    const unit = kpiData.unit;
    
    currentValue.textContent = `${newValue}${unit}`;
    
    // Add animation effect
    currentValue.style.transform = 'scale(1.1)';
    setTimeout(() => {
      currentValue.style.transform = 'scale(1)';
    }, 200);
  }
}

// Initialize Circular Progress
function initializeCircularProgress() {
  const progressElements = document.querySelectorAll('.circular-progress');
  
  progressElements.forEach(element => {
    const percentage = element.getAttribute('data-percentage') || 100;
    const circle = element.querySelector('.progress-ring__progress');
    
    if (circle) {
      const radius = circle.r.baseVal.value;
      const circumference = radius * 2 * Math.PI;
      
      circle.style.strokeDasharray = `${circumference} ${circumference}`;
      circle.style.strokeDashoffset = circumference;
      
      // Animate the progress
      setTimeout(() => {
        const offset = circumference - (percentage / 100 * circumference);
        circle.style.strokeDashoffset = offset;
      }, 500);
    }
  });
}

// Utility Functions
function refreshData() {
  showNotification('Refreshing dashboard data...');
  
  // Simulate data refresh
  setTimeout(() => {
    // Update timestamp
    const timestamp = document.querySelector('.timestamp');
    if (timestamp) {
      timestamp.textContent = `Last updated: ${new Date().toLocaleString()}`;
    }
    
    // Reinitialize charts
    initializeCharts();
    
    showNotification('Dashboard data refreshed successfully!', 'success');
  }, 1000);
}

function exportData() {
  showNotification('Preparing export...');
  
  // Simulate export functionality
  setTimeout(() => {
    // Create a simple CSV-like data structure
    const exportData = {
      timestamp: new Date().toISOString(),
      kpis: dashboardData.strategic_kpis,
      financial: dashboardData.financial_trajectory,
      operational: dashboardData.operational_metrics
    };
    
    // In a real application, this would trigger an actual download
    console.log('Export data:', exportData);
    
    showNotification('Data exported successfully! Check console for details.', 'success');
  }, 1500);
}

function showNotification(message, type = 'info') {
  // Remove existing notifications
  const existingNotification = document.querySelector('.notification');
  if (existingNotification) {
    existingNotification.remove();
  }
  
  const notification = document.createElement('div');
  notification.className = `notification notification-${type}`;
  notification.innerHTML = `
    <div class="notification-content">
      <span class="notification-message">${message}</span>
      <button class="notification-close" onclick="this.parentElement.parentElement.remove()">&times;</button>
    </div>
  `;
  
  // Add notification styles
  notification.style.cssText = `
    position: fixed;
    top: 20px;
    right: 20px;
    background: ${type === 'success' ? '#107C10' : type === 'error' ? '#D13438' : '#0078D4'};
    color: white;
    padding: 12px 20px;
    border-radius: 8px;
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
    z-index: 1000;
    animation: slideIn 0.3s ease;
    max-width: 400px;
  `;
  
  // Add slide-in animation
  const style = document.createElement('style');
  style.textContent = `
    @keyframes slideIn {
      from {
        transform: translateX(100%);
        opacity: 0;
      }
      to {
        transform: translateX(0);
        opacity: 1;
      }
    }
    .notification-content {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 12px;
    }
    .notification-close {
      background: none;
      border: none;
      color: white;
      font-size: 18px;
      cursor: pointer;
      padding: 0;
      width: 20px;
      height: 20px;
      display: flex;
      align-items: center;
      justify-content: center;
    }
  `;
  document.head.appendChild(style);
  
  document.body.appendChild(notification);
  
  // Auto-remove after 5 seconds
  setTimeout(() => {
    if (notification.parentElement) {
      notification.remove();
    }
  }, 5000);
}

// Add CSS for highlight effect
const highlightStyle = document.createElement('style');
highlightStyle.textContent = `
  .highlight {
    transform: scale(1.02);
    box-shadow: 0 8px 20px rgba(0, 120, 212, 0.3) !important;
    border: 2px solid #0078D4 !important;
    transition: all 0.3s ease;
  }
`;
document.head.appendChild(highlightStyle);

// Export functions for global access
window.refreshData = refreshData;
window.exportData = exportData;