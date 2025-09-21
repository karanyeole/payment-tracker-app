// Payment Tracker Pro - Main JavaScript

class PaymentTracker {
    constructor() {
        this.payments = [];
        this.currentEditId = null;
        this.currentFilter = 'all';
        this.searchTerm = '';
        
        this.init();
    }

    init() {
        this.loadPayments();
        this.setupEventListeners();
        this.setupTheme();
        this.renderPayments();
        this.updateStats();
        this.setupPWA();
        this.requestNotificationPermission();
    }

    setupEventListeners() {
        // FAB and modal controls
        document.getElementById('fabBtn').addEventListener('click', () => this.openAddModal());
        document.getElementById('addFirstPayment').addEventListener('click', () => this.openAddModal());
        document.getElementById('closeModal').addEventListener('click', () => this.closeModal());
        document.getElementById('closeViewModal').addEventListener('click', () => this.closeViewModal());
        document.getElementById('closeChartModal').addEventListener('click', () => this.closeChartModal());

        // Form submission
        document.getElementById('paymentForm').addEventListener('submit', (e) => this.handleFormSubmit(e));
        
        // Image preview
        document.getElementById('paymentScreenshot').addEventListener('change', (e) => this.handleImageUpload(e));
        
        // Category tabs
        document.querySelectorAll('.category-tab').forEach(tab => {
            tab.addEventListener('click', (e) => this.handleCategoryFilter(e));
        });
        
        // Search
        document.getElementById('searchInput').addEventListener('input', (e) => this.handleSearch(e));
        
        // Export
        document.getElementById('exportBtn').addEventListener('click', () => this.exportData());
        
        // Theme toggle
        document.getElementById('themeToggle').addEventListener('click', () => this.toggleTheme());
        
        // Edit and delete buttons
        document.getElementById('editPaymentBtn').addEventListener('click', () => this.editCurrentPayment());
        document.getElementById('deleteBtn').addEventListener('click', () => this.deleteCurrentPayment());
        
        // Modal backdrop clicks
        document.getElementById('paymentModal').addEventListener('click', (e) => {
            if (e.target.id === 'paymentModal') this.closeModal();
        });
        
        document.getElementById('viewModal').addEventListener('click', (e) => {
            if (e.target.id === 'viewModal') this.closeViewModal();
        });
        
        document.getElementById('chartModal').addEventListener('click', (e) => {
            if (e.target.id === 'chartModal') this.closeChartModal();
        });

        // Keyboard shortcuts
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                this.closeModal();
                this.closeViewModal();
                this.closeChartModal();
            }
            if (e.ctrlKey && e.key === 'n') {
                e.preventDefault();
                this.openAddModal();
            }
        });
    }

    setupTheme() {
        const savedTheme = localStorage.getItem('theme');
        const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        
        if (savedTheme === 'dark' || (!savedTheme && systemPrefersDark)) {
            document.documentElement.classList.add('dark');
        }
        
        // Listen for system theme changes
        window.matchMedia('(prefers-color-scheme: dark)').addListener((e) => {
            if (!localStorage.getItem('theme')) {
                if (e.matches) {
                    document.documentElement.classList.add('dark');
                } else {
                    document.documentElement.classList.remove('dark');
                }
            }
        });
    }

    toggleTheme() {
        const isDark = document.documentElement.classList.contains('dark');
        if (isDark) {
            document.documentElement.classList.remove('dark');
            localStorage.setItem('theme', 'light');
        } else {
            document.documentElement.classList.add('dark');
            localStorage.setItem('theme', 'dark');
        }
    }

    loadPayments() {
        const saved = localStorage.getItem('paymentTrackerData');
        if (saved) {
            this.payments = JSON.parse(saved);
        }
    }

    savePayments() {
        localStorage.setItem('paymentTrackerData', JSON.stringify(this.payments));
    }

    openAddModal() {
        this.currentEditId = null;
        document.getElementById('modalTitle').textContent = 'Add Payment';
        document.getElementById('submitText').textContent = 'Save Payment';
        document.getElementById('deleteBtn').classList.add('hidden');
        this.clearForm();
        this.showModal();
    }

    openEditModal(payment) {
        this.currentEditId = payment.id;
        document.getElementById('modalTitle').textContent = 'Edit Payment';
        document.getElementById('submitText').textContent = 'Update Payment';
        document.getElementById('deleteBtn').classList.remove('hidden');
        this.populateForm(payment);
        this.showModal();
    }

    showModal() {
        const modal = document.getElementById('paymentModal');
        const content = document.getElementById('modalContent');
        
        modal.classList.remove('hidden');
        setTimeout(() => {
            content.classList.remove('scale-95', 'opacity-0');
            content.classList.add('scale-100', 'opacity-100');
        }, 10);
    }

    closeModal() {
        const modal = document.getElementById('paymentModal');
        const content = document.getElementById('modalContent');
        
        content.classList.add('scale-95', 'opacity-0');
        content.classList.remove('scale-100', 'opacity-100');
        
        setTimeout(() => {
            modal.classList.add('hidden');
        }, 300);
    }

    showViewModal(payment) {
        this.currentEditId = payment.id;
        this.populateViewModal(payment);
        
        const modal = document.getElementById('viewModal');
        const content = document.getElementById('viewModalContent');
        
        modal.classList.remove('hidden');
        setTimeout(() => {
            content.classList.remove('scale-95', 'opacity-0');
            content.classList.add('scale-100', 'opacity-100');
        }, 10);
    }

    closeViewModal() {
        const modal = document.getElementById('viewModal');
        const content = document.getElementById('viewModalContent');
        
        content.classList.add('scale-95', 'opacity-0');
        content.classList.remove('scale-100', 'opacity-100');
        
        setTimeout(() => {
            modal.classList.add('hidden');
        }, 300);
    }

    closeChartModal() {
        const modal = document.getElementById('chartModal');
        const content = document.getElementById('chartModalContent');
        
        content.classList.add('scale-95', 'opacity-0');
        content.classList.remove('scale-100', 'opacity-100');
        
        setTimeout(() => {
            modal.classList.add('hidden');
        }, 300);
    }

    clearForm() {
        document.getElementById('paymentForm').reset();
        document.getElementById('imagePreview').classList.add('hidden');
        document.getElementById('paymentDate').value = new Date().toISOString().split('T')[0];
        document.getElementById('paymentPaid').checked = true;
    }

    populateForm(payment) {
        document.getElementById('categorySelect').value = payment.category;
        document.getElementById('paymentDate').value = payment.date;
        document.getElementById('paymentAmount').value = payment.amount;
        document.getElementById('paymentNotes').value = payment.notes || '';
        document.getElementById('paymentPaid').checked = payment.paid;
        
        if (payment.screenshot) {
            document.getElementById('imagePreview').classList.remove('hidden');
            document.getElementById('previewImg').src = payment.screenshot;
        } else {
            document.getElementById('imagePreview').classList.add('hidden');
        }
    }

    populateViewModal(payment) {
        const detailsContainer = document.getElementById('viewPaymentDetails');
        const categoryEmoji = this.getCategoryEmoji(payment.category);
        const statusColor = payment.paid ? 'text-green-600' : 'text-red-600';
        const statusText = payment.paid ? 'Paid' : 'Pending';
        
        detailsContainer.innerHTML = `
            <div class="glassmorphism rounded-xl p-4 mb-4">
                <div class="flex items-center justify-between mb-2">
                    <span class="text-sm text-gray-500 dark:text-gray-400">Category</span>
                    <span class="font-medium">${categoryEmoji} ${payment.category}</span>
                </div>
                <div class="flex items-center justify-between mb-2">
                    <span class="text-sm text-gray-500 dark:text-gray-400">Date</span>
                    <span class="font-medium">${this.formatDate(payment.date)}</span>
                </div>
                <div class="flex items-center justify-between mb-2">
                    <span class="text-sm text-gray-500 dark:text-gray-400">Amount</span>
                    <span class="font-bold text-lg">₹${this.formatAmount(payment.amount)}</span>
                </div>
                <div class="flex items-center justify-between">
                    <span class="text-sm text-gray-500 dark:text-gray-400">Status</span>
                    <span class="font-medium ${statusColor}">${statusText}</span>
                </div>
            </div>
            
            ${payment.screenshot ? `
                <div class="glassmorphism rounded-xl p-4 mb-4">
                    <h4 class="font-medium mb-2 text-gray-700 dark:text-gray-300">Screenshot</h4>
                    <img src="${payment.screenshot}" alt="Payment screenshot" class="w-full rounded-lg cursor-pointer" onclick="this.requestFullscreen()">
                </div>
            ` : ''}
            
            ${payment.notes ? `
                <div class="glassmorphism rounded-xl p-4">
                    <h4 class="font-medium mb-2 text-gray-700 dark:text-gray-300">Notes</h4>
                    <p class="text-gray-600 dark:text-gray-400">${payment.notes}</p>
                </div>
            ` : ''}
        `;
    }

    handleImageUpload(e) {
        const file = e.target.files[0];
        if (!file) return;

        // Validate file size (max 5MB)
        if (file.size > 5 * 1024 * 1024) {
            this.showNotification('Image size should be less than 5MB', 'error');
            e.target.value = '';
            return;
        }

        // Validate file type
        if (!file.type.startsWith('image/')) {
            this.showNotification('Please select a valid image file', 'error');
            e.target.value = '';
            return;
        }

        const reader = new FileReader();
        reader.onload = (e) => {
            const img = new Image();
            img.onload = () => {
                const canvas = document.createElement('canvas');
                const ctx = canvas.getContext('2d');
                
                // Resize image if too large
                const maxWidth = 800;
                const maxHeight = 600;
                let { width, height } = img;
                
                if (width > maxWidth || height > maxHeight) {
                    const ratio = Math.min(maxWidth / width, maxHeight / height);
                    width *= ratio;
                    height *= ratio;
                }
                
                canvas.width = width;
                canvas.height = height;
                ctx.drawImage(img, 0, 0, width, height);
                
                const compressedDataUrl = canvas.toDataURL('image/jpeg', 0.8);
                document.getElementById('imagePreview').classList.remove('hidden');
                document.getElementById('previewImg').src = compressedDataUrl;
            };
            img.src = e.target.result;
        };
        reader.readAsDataURL(file);
    }

    handleFormSubmit(e) {
        e.preventDefault();
        
        const formData = {
            category: document.getElementById('categorySelect').value,
            date: document.getElementById('paymentDate').value,
            amount: parseFloat(document.getElementById('paymentAmount').value),
            notes: document.getElementById('paymentNotes').value,
            paid: document.getElementById('paymentPaid').checked,
            screenshot: document.getElementById('previewImg').src || null
        };

        // Validate future date
        if (new Date(formData.date) > new Date()) {
            this.showNotification('Payment date cannot be in the future', 'error');
            return;
        }

        if (this.currentEditId) {
            this.updatePayment(formData);
        } else {
            this.addPayment(formData);
        }
    }

    addPayment(data) {
        const payment = {
            id: this.generateId(),
            ...data,
            createdAt: new Date().toISOString()
        };
        
        this.payments.unshift(payment);
        this.savePayments();
        this.renderPayments();
        this.updateStats();
        this.closeModal();
        this.showSuccessAnimation();
        this.showNotification('Payment added successfully!', 'success');
        
        // Set up reminder for next month if it's a recurring payment
        if (data.category === 'PG Rent' || data.category === 'Mess') {
            this.scheduleReminder(payment);
        }
    }

    updatePayment(data) {
        const index = this.payments.findIndex(p => p.id === this.currentEditId);
        if (index !== -1) {
            this.payments[index] = { ...this.payments[index], ...data };
            this.savePayments();
            this.renderPayments();
            this.updateStats();
            this.closeModal();
            this.showNotification('Payment updated successfully!', 'success');
        }
    }

    deleteCurrentPayment() {
        if (!this.currentEditId) return;
        
        if (confirm('Are you sure you want to delete this payment? This action cannot be undone.')) {
            this.payments = this.payments.filter(p => p.id !== this.currentEditId);
            this.savePayments();
            this.renderPayments();
            this.updateStats();
            this.closeModal();
            this.closeViewModal();
            this.showNotification('Payment deleted successfully!', 'success');
        }
    }

    editCurrentPayment() {
        const payment = this.payments.find(p => p.id === this.currentEditId);
        if (payment) {
            this.closeViewModal();
            setTimeout(() => this.openEditModal(payment), 300);
        }
    }

    handleCategoryFilter(e) {
        // Remove active class from all tabs
        document.querySelectorAll('.category-tab').forEach(tab => {
            tab.classList.remove('active');
        });
        
        // Add active class to clicked tab
        e.target.classList.add('active');
        
        this.currentFilter = e.target.dataset.category;
        this.renderPayments();
    }

    handleSearch(e) {
        this.searchTerm = e.target.value.toLowerCase();
        this.renderPayments();
    }

    renderPayments() {
        const grid = document.getElementById('paymentsGrid');
        const emptyState = document.getElementById('emptyState');
        
        let filteredPayments = this.payments;
        
        // Apply category filter
        if (this.currentFilter !== 'all') {
            filteredPayments = filteredPayments.filter(p => p.category === this.currentFilter);
        }
        
        // Apply search filter
        if (this.searchTerm) {
            filteredPayments = filteredPayments.filter(p =>
                p.category.toLowerCase().includes(this.searchTerm) ||
                p.amount.toString().includes(this.searchTerm) ||
                (p.notes && p.notes.toLowerCase().includes(this.searchTerm)) ||
                this.formatDate(p.date).toLowerCase().includes(this.searchTerm)
            );
        }
        
        if (filteredPayments.length === 0) {
            grid.classList.add('hidden');
            emptyState.classList.remove('hidden');
        } else {
            grid.classList.remove('hidden');
            emptyState.classList.add('hidden');
            
            grid.innerHTML = filteredPayments.map(payment => this.createPaymentCard(payment)).join('');
            
            // Add click listeners to cards
            setTimeout(() => {
                document.querySelectorAll('[data-payment-id]').forEach(card => {
                    card.addEventListener('click', (e) => {
                        const paymentId = e.currentTarget.dataset.paymentId;
                        const payment = this.payments.find(p => p.id === paymentId);
                        if (payment) {
                            this.showViewModal(payment);
                        }
                    });
                });
            }, 100);
        }
    }

    createPaymentCard(payment) {
        const categoryEmoji = this.getCategoryEmoji(payment.category);
        const statusColor = payment.paid ? 'text-green-600' : 'text-red-600';
        const statusBg = payment.paid ? 'bg-green-100 dark:bg-green-900' : 'bg-red-100 dark:bg-red-900';
        const statusText = payment.paid ? 'Paid' : 'Pending';
        const isOverdue = !payment.paid && new Date(payment.date) < new Date();
        
        return `
            <div 
                class="glassmorphism rounded-2xl p-6 hover:scale-105 transition-all duration-300 cursor-pointer animate-fade-in group"
                data-payment-id="${payment.id}"
            >
                <div class="flex items-start justify-between mb-4">
                    <div class="flex items-center space-x-2">
                        <span class="text-2xl">${categoryEmoji}</span>
                        <div>
                            <h3 class="font-semibold text-lg text-gray-800 dark:text-white">${payment.category}</h3>
                            <p class="text-sm text-gray-500 dark:text-gray-400">${this.formatDate(payment.date)}</p>
                        </div>
                    </div>
                    <span class="${statusBg} ${statusColor} px-3 py-1 rounded-full text-xs font-medium">
                        ${statusText}
                    </span>
                </div>
                
                <div class="flex items-center justify-between mb-4">
                    <div class="text-3xl font-bold text-gray-800 dark:text-white">
                        ₹${this.formatAmount(payment.amount)}
                    </div>
                    ${isOverdue ? '<span class="text-red-500 text-sm font-medium animate-pulse">Overdue</span>' : ''}
                </div>
                
                ${payment.screenshot ? `
                    <div class="mb-4">
                        <img src="${payment.screenshot}" alt="Screenshot" class="w-full h-32 object-cover rounded-lg">
                    </div>
                ` : ''}
                
                ${payment.notes ? `
                    <p class="text-gray-600 dark:text-gray-400 text-sm mb-4 line-clamp-2">
                        ${payment.notes}
                    </p>
                ` : ''}
                
                <div class="flex items-center justify-between text-xs text-gray-500 dark:text-gray-400">
                    <span>Click to view details</span>
                    <svg class="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path>
                    </svg>
                </div>
            </div>
        `;
    }

    updateStats() {
        const statsContainer = document.getElementById('quickStats');
        
        const totalAmount = this.payments.reduce((sum, p) => sum + p.amount, 0);
        const paidAmount = this.payments.filter(p => p.paid).reduce((sum, p) => sum + p.amount, 0);
        const pendingAmount = totalAmount - paidAmount;
        
        const categoryStats = {};
        this.payments.forEach(p => {
            if (!categoryStats[p.category]) {
                categoryStats[p.category] = { total: 0, count: 0 };
            }
            categoryStats[p.category].total += p.amount;
            categoryStats[p.category].count += 1;
        });
        
        // Get next due date (approximate)
        const nextDue = this.getNextDueDate();
        
        statsContainer.innerHTML = `
            <div class="glassmorphism rounded-2xl p-6 text-center hover:scale-105 transition-all duration-300 cursor-pointer" onclick="paymentTracker.showCategoryChart()">
                <div class="text-3xl mb-2">💰</div>
                <h4 class="text-xl font-bold text-gray-800 dark:text-white">₹${this.formatAmount(totalAmount)}</h4>
                <p class="text-gray-600 dark:text-gray-400">Total Spent</p>
            </div>
            
            <div class="glassmorphism rounded-2xl p-6 text-center hover:scale-105 transition-all duration-300">
                <div class="text-3xl mb-2">✅</div>
                <h4 class="text-xl font-bold text-green-600">₹${this.formatAmount(paidAmount)}</h4>
                <p class="text-gray-600 dark:text-gray-400">Total Paid</p>
            </div>
            
            <div class="glassmorphism rounded-2xl p-6 text-center hover:scale-105 transition-all duration-300">
                <div class="text-3xl mb-2">⏳</div>
                <h4 class="text-xl font-bold text-red-600">₹${this.formatAmount(pendingAmount)}</h4>
                <p class="text-gray-600 dark:text-gray-400">Pending</p>
            </div>
        `;
        
        if (nextDue) {
            statsContainer.innerHTML += `
                <div class="glassmorphism rounded-2xl p-6 text-center hover:scale-105 transition-all duration-300 md:col-span-3">
                    <div class="text-2xl mb-2">📅</div>
                    <h4 class="text-lg font-bold text-blue-600">${nextDue}</h4>
                    <p class="text-gray-600 dark:text-gray-400">Next Due (Estimated)</p>
                </div>
            `;
        }
    }

    showCategoryChart() {
        const modal = document.getElementById('chartModal');
        const content = document.getElementById('chartModalContent');
        const canvas = document.getElementById('paymentChart');
        
        modal.classList.remove('hidden');
        setTimeout(() => {
            content.classList.remove('scale-95', 'opacity-0');
            content.classList.add('scale-100', 'opacity-100');
            
            // Create chart
            const ctx = canvas.getContext('2d');
            
            const categoryData = {};
            this.payments.forEach(p => {
                if (!categoryData[p.category]) {
                    categoryData[p.category] = 0;
                }
                categoryData[p.category] += p.amount;
            });
            
            const colors = {
                'PG Rent': '#3B82F6',
                'Mess': '#10B981',
                'Other': '#F59E0B'
            };
            
            new Chart(ctx, {
                type: 'doughnut',
                data: {
                    labels: Object.keys(categoryData),
                    datasets: [{
                        data: Object.values(categoryData),
                        backgroundColor: Object.keys(categoryData).map(cat => colors[cat] || '#6B7280'),
                        borderWidth: 0,
                        hoverOffset: 4
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: {
                            position: 'bottom',
                            labels: {
                                padding: 20,
                                font: {
                                    size: 14
                                }
                            }
                        },
                        tooltip: {
                            callbacks: {
                                label: (context) => {
                                    const value = context.parsed;
                                    const total = context.dataset.data.reduce((a, b) => a + b, 0);
                                    const percentage = ((value / total) * 100).toFixed(1);
                                    return `${context.label}: ₹${this.formatAmount(value)} (${percentage}%)`;
                                }
                            }
                        }
                    },
                    animation: {
                        animateScale: true,
                        animateRotate: true
                    }
                }
            });
        }, 10);
    }

    getNextDueDate() {
        // Simple logic to estimate next due date based on pattern
        const rentPayments = this.payments.filter(p => p.category === 'PG Rent').slice(0, 3);
        if (rentPayments.length > 0) {
            const lastPayment = new Date(rentPayments[0].date);
            const nextMonth = new Date(lastPayment.getFullYear(), lastPayment.getMonth() + 1, lastPayment.getDate());
            return this.formatDate(nextMonth.toISOString().split('T')[0]);
        }
        return null;
    }

    exportData() {
        const data = {
            exportDate: new Date().toISOString(),
            totalPayments: this.payments.length,
            payments: this.payments.map(p => ({
                ...p,
                screenshot: p.screenshot ? '[Image Data]' : null // Don't export image data
            }))
        };
        
        const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `payment-tracker-${new Date().toISOString().split('T')[0]}.json`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        
        this.showNotification('Data exported successfully!', 'success');
    }

    showSuccessAnimation() {
        // Create confetti effect
        for (let i = 0; i < 20; i++) {
            const confetti = document.createElement('div');
            confetti.className = 'confetti';
            confetti.style.left = Math.random() * 100 + 'vw';
            confetti.style.backgroundColor = ['#3B82F6', '#10B981', '#F59E0B', '#EF4444'][Math.floor(Math.random() * 4)];
            confetti.style.animationDelay = Math.random() * 2 + 's';
            document.body.appendChild(confetti);
            
            setTimeout(() => {
                confetti.remove();
            }, 3000);
        }
    }

    showNotification(message, type = 'info') {
        // Create notification element
        const notification = document.createElement('div');
        notification.className = `fixed top-4 right-4 z-50 glassmorphism rounded-xl p-4 max-w-sm transform translate-x-full transition-all duration-300 ${
            type === 'success' ? 'border-green-500 text-green-800 dark:text-green-300' :
            type === 'error' ? 'border-red-500 text-red-800 dark:text-red-300' :
            'border-blue-500 text-blue-800 dark:text-blue-300'
        }`;
        
        notification.innerHTML = `
            <div class="flex items-center space-x-2">
                <div class="flex-shrink-0">
                    ${type === 'success' ? '✅' : type === 'error' ? '❌' : 'ℹ️'}
                </div>
                <div class="flex-1">
                    <p class="text-sm font-medium">${message}</p>
                </div>
                <button onclick="this.parentElement.parentElement.remove()" class="flex-shrink-0 text-gray-400 hover:text-gray-600">
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
                    </svg>
                </button>
            </div>
        `;
        
        document.body.appendChild(notification);
        
        // Animate in
        setTimeout(() => {
            notification.classList.remove('translate-x-full');
        }, 100);
        
        // Auto remove after 5 seconds
        setTimeout(() => {
            notification.classList.add('translate-x-full');
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.remove();
                }
            }, 300);
        }, 5000);
    }

    scheduleReminder(payment) {
        if ('serviceWorker' in navigator && 'Notification' in window) {
            const nextMonth = new Date();
            nextMonth.setMonth(nextMonth.getMonth() + 1);
            nextMonth.setDate(Math.max(1, new Date(payment.date).getDate() - 3));
            
            const timeDiff = nextMonth.getTime() - Date.now();
            if (timeDiff > 0) {
                setTimeout(() => {
                    this.showReminder(payment);
                }, Math.min(timeDiff, 2147483647)); // Max timeout value
            }
        }
    }

    showReminder(payment) {
        if (Notification.permission === 'granted') {
            new Notification(`${payment.category} Payment Reminder`, {
                body: `Your ${payment.category} payment of ₹${this.formatAmount(payment.amount)} is due soon!`,
                icon: '/favicon.ico',
                badge: '/favicon.ico'
            });
        }
    }

    requestNotificationPermission() {
        if ('Notification' in window && Notification.permission === 'default') {
            Notification.requestPermission();
        }
    }

    setupPWA() {
        // Register service worker
        if ('serviceWorker' in navigator) {
            navigator.serviceWorker.register('service-worker.js')
                .then(registration => {
                    console.log('ServiceWorker registration successful');
                })
                .catch(err => {
                    console.log('ServiceWorker registration failed');
                });
        }

        // Handle PWA install prompt
        let deferredPrompt;
        
        window.addEventListener('beforeinstallprompt', (e) => {
            deferredPrompt = e;
            e.preventDefault();
            
            // Show custom install button
            const installBtn = document.createElement('button');
            installBtn.innerHTML = '📱 Install App';
            installBtn.className = 'fixed bottom-20 left-4 bg-blue-500 hover:bg-blue-600 text-white rounded-full px-4 py-2 text-sm font-medium transition-all duration-300 transform hover:scale-105 shadow-lg z-40';
            installBtn.addEventListener('click', () => {
                deferredPrompt.prompt();
                deferredPrompt.userChoice.then((choiceResult) => {
                    if (choiceResult.outcome === 'accepted') {
                        installBtn.remove();
                    }
                    deferredPrompt = null;
                });
            });
            document.body.appendChild(installBtn);
            
            // Auto-hide after 10 seconds
            setTimeout(() => {
                if (installBtn.parentNode) {
                    installBtn.remove();
                }
            }, 10000);
        });
    }

    // Utility functions
    generateId() {
        return Date.now().toString(36) + Math.random().toString(36).substr(2);
    }

    formatAmount(amount) {
        return new Intl.NumberFormat('en-IN').format(amount);
    }

    formatDate(dateString) {
        const options = { 
            year: 'numeric', 
            month: 'short', 
            day: 'numeric' 
        };
        return new Date(dateString).toLocaleDateString('en-IN', options);
    }

    getCategoryEmoji(category) {
        const emojis = {
            'PG Rent': '🏠',
            'Mess': '🍽️',
            'Other': '💼'
        };
        return emojis[category] || '💳';
    }
}

// Initialize the app
const paymentTracker = new PaymentTracker();

// Add CSS for active category tab
const style = document.createElement('style');
style.textContent = `
    .category-tab.active {
        background: rgba(59, 130, 246, 0.2);
        border: 1px solid rgba(59, 130, 246, 0.3);
        color: #3B82F6;
        transform: translateY(-2px);
        box-shadow: 0 10px 25px rgba(59, 130, 246, 0.2);
    }
    
    .dark .category-tab.active {
        background: rgba(59, 130, 246, 0.3);
        border: 1px solid rgba(59, 130, 246, 0.4);
        color: #60A5FA;
    }
`;
document.head.appendChild(style);