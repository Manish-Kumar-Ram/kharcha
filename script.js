let expenses = [];
let incomes = [];
let investments = [];
let monthlyBudget = 30000;
let categoryChartInstance = null;
let contributorChartInstance = null;

const defaultContributors = ['Manish', 'Mummy', 'Papa', 'Sumit', 'Amit', 'Family'];

// DOM Elements
const sidebar = document.getElementById('sidebar');
const sidebarToggle = document.getElementById('sidebarToggle');
const sidebarBackdrop = document.getElementById('sidebarBackdrop');
const themeToggle = document.getElementById('themeToggle');
const pageTitle = document.getElementById('pageTitle');
const currentDateDisplay = document.getElementById('currentDateDisplay');

const navLinks = document.querySelectorAll('.nav-link[data-section]');
const contentSections = document.querySelectorAll('.content-section');

// Expense Modal Elements
const expenseForm = document.getElementById('expenseForm');
const expenseModalEl = document.getElementById('expenseModal');
const expenseModal = new bootstrap.Modal(expenseModalEl);
const expenseModalLabel = document.getElementById('expenseModalLabel');
const expenseIdInput = document.getElementById('expenseId');
const expenseTitleInput = document.getElementById('expenseTitle');
const expenseAmountInput = document.getElementById('expenseAmount');
const expenseContributorInput = document.getElementById('expenseContributor');
const customContributorContainer = document.getElementById('customContributorContainer');
const customContributorInput = document.getElementById('customContributorInput');
const expenseCategoryInput = document.getElementById('expenseCategory');
const expenseDateInput = document.getElementById('expenseDate');
const expensePaymentInput = document.getElementById('expensePayment');
const expenseNotesInput = document.getElementById('expenseNotes');

// Income Modal Elements
const incomeForm = document.getElementById('incomeForm');
const incomeModalEl = document.getElementById('incomeModal');
const incomeModal = new bootstrap.Modal(incomeModalEl);
const incomeModalLabel = document.getElementById('incomeModalLabel');
const incomeIdInput = document.getElementById('incomeId');
const incomeTitleInput = document.getElementById('incomeTitle');
const incomeAmountInput = document.getElementById('incomeAmount');
const incomeReceiverInput = document.getElementById('incomeReceiver');
const incomeDateInput = document.getElementById('incomeDate');
const incomeNotesInput = document.getElementById('incomeNotes');

// Investment Modal Elements
const investmentForm = document.getElementById('investmentForm');
const investmentModalEl = document.getElementById('investmentModal');
const investmentModal = new bootstrap.Modal(investmentModalEl);
const investmentIdInput = document.getElementById('investmentId');
const investmentTitleInput = document.getElementById('investmentTitle');
const investmentTypeInput = document.getElementById('investmentType');
const investmentOwnerInput = document.getElementById('investmentOwner');
const investmentAmountInput = document.getElementById('investmentAmount');
const investmentDateInput = document.getElementById('investmentDate');
const investmentNotesInput = document.getElementById('investmentNotes');

// Investment Tx Modal Elements
const investmentTxForm = document.getElementById('investmentTxForm');
const investmentTxModalEl = document.getElementById('investmentTxModal');
const investmentTxModal = new bootstrap.Modal(investmentTxModalEl);
const txInvestmentId = document.getElementById('txInvestmentId');
const txType = document.getElementById('txType');
const txModalTitle = document.getElementById('txModalTitle');
const txAmountLabel = document.getElementById('txAmountLabel');
const txAmount = document.getElementById('txAmount');
const txNote = document.getElementById('txNote');
const txSubmitBtn = document.getElementById('txSubmitBtn');

const budgetModal = new bootstrap.Modal(document.getElementById('budgetModal'));
const budgetForm = document.getElementById('budgetForm');
const budgetInput = document.getElementById('budgetInput');
const budgetSpentText = document.getElementById('budgetSpentText');
const budgetTargetText = document.getElementById('budgetTargetText');
const budgetProgressBar = document.getElementById('budgetProgressBar');
const budgetStatusText = document.getElementById('budgetStatusText');

const searchInput = document.getElementById('searchInput');
const filterCategory = document.getElementById('filterCategory');
const filterContributor = document.getElementById('filterContributor');
const filterMonth = document.getElementById('filterMonth');
const sortBy = document.getElementById('sortBy');
const clearFiltersBtn = document.getElementById('clearFiltersBtn');

const recentTableBody = document.getElementById('recentTableBody');
const fullTableBody = document.getElementById('fullTableBody');
const emptyState = document.getElementById('emptyState');
const viewAllExpensesBtn = document.getElementById('viewAllExpensesBtn');

const cardTotalExpenses = document.getElementById('cardTotalExpenses');
const cardTodayExpenses = document.getElementById('cardTodayExpenses');
const cardMonthExpenses = document.getElementById('cardMonthExpenses');
const cardMonthIncome = document.getElementById('cardMonthIncome');
const cardTotalInvestments = document.getElementById('cardTotalInvestments');
const dashboardContributorsSummary = document.getElementById('dashboardContributorsSummary');
const detailedMonthlySummaryContainer = document.getElementById('detailedMonthlySummaryContainer');

const incomeTableBody = document.getElementById('incomeTableBody');
const incomeEmptyState = document.getElementById('incomeEmptyState');

const investmentsTableBody = document.getElementById('investmentsTableBody');
const investmentEmptyState = document.getElementById('investmentEmptyState');

const clearCurrentMonthBtn = document.getElementById('clearCurrentMonthBtn');
const downloadMonthlyReportBtn = document.getElementById('downloadMonthlyReportBtn');
const downloadReportFromTab = document.getElementById('downloadReportFromTab');
const settingsDownloadPdfBtn = document.getElementById('settingsDownloadPdfBtn');

const liveToast = document.getElementById('liveToast');
const toastMessage = document.getElementById('toastMessage');
const toast = new bootstrap.Toast(liveToast);

document.addEventListener('DOMContentLoaded', () => {
    loadData();
    setupEventListeners();
    renderAll();
    initTheme();
    
    expenseDateInput.value = new Date().toISOString().split('T')[0];
    incomeDateInput.value = new Date().toISOString().split('T')[0];
    investmentDateInput.value = new Date().toISOString().split('T')[0];
    currentDateDisplay.textContent = new Date().toLocaleDateString('en-IN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
});

function loadData() {
    const savedExp = localStorage.getItem('expensepro_expenses');
    if (savedExp) {
        try { expenses = JSON.parse(savedExp); } catch (e) { expenses = []; }
    }
    const savedInc = localStorage.getItem('expensepro_incomes');
    if (savedInc) {
        try { incomes = JSON.parse(savedInc); } catch (e) { incomes = []; }
    }
    const savedInv = localStorage.getItem('expensepro_investments');
    if (savedInv) {
        try { investments = JSON.parse(savedInv); } catch (e) { investments = []; }
    }
    const savedBudget = localStorage.getItem('expensepro_budget');
    if (savedBudget) monthlyBudget = parseFloat(savedBudget) || 30000;
}

function saveExpenses() {
    localStorage.setItem('expensepro_expenses', JSON.stringify(expenses));
}

function saveIncomes() {
    localStorage.setItem('expensepro_incomes', JSON.stringify(incomes));
}

function saveInvestments() {
    localStorage.setItem('expensepro_investments', JSON.stringify(investments));
}

function saveBudget() {
    localStorage.setItem('expensepro_budget', monthlyBudget);
}

function showToast(message, type = 'success') {
    toastMessage.textContent = message;
    liveToast.className = `toast align-items-center text-bg-${type === 'success' ? 'primary' : 'danger'} border-0 rounded-4 shadow`;
    toast.show();
}

function formatCurrency(amount) {
    return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 2 }).format(amount);
}

function closeMobileSidebar() {
    sidebar.classList.remove('show');
    sidebarBackdrop.classList.remove('show');
}

function setupEventListeners() {
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const target = link.getAttribute('data-section');
            navLinks.forEach(l => l.classList.remove('active'));
            link.classList.add('active');

            contentSections.forEach(sec => sec.classList.add('d-none'));
            document.getElementById(`${target}-section`).classList.remove('d-none');
            pageTitle.textContent = link.textContent.trim();

            if (window.innerWidth < 992) {
                closeMobileSidebar();
            }
        });
    });

    sidebarToggle.addEventListener('click', () => {
        sidebar.classList.toggle('show');
        sidebarBackdrop.classList.toggle('show');
    });

    sidebarBackdrop.addEventListener('click', closeMobileSidebar);

    viewAllExpensesBtn.addEventListener('click', () => {
        document.querySelector('[data-section="expenses"]').click();
    });

    themeToggle.addEventListener('change', () => {
        const theme = themeToggle.checked ? 'dark' : 'light';
        document.documentElement.setAttribute('data-bs-theme', theme);
        localStorage.setItem('expensepro_theme', theme);
    });

    expenseContributorInput.addEventListener('change', (e) => {
        if (e.target.value === 'Other') {
            customContributorContainer.classList.remove('d-none');
            customContributorInput.setAttribute('required', 'true');
        } else {
            customContributorContainer.classList.add('d-none');
            customContributorInput.removeAttribute('required');
            customContributorInput.value = '';
        }
    });

    document.getElementById('openAddModalBtn').addEventListener('click', () => {
        expenseForm.reset();
        expenseIdInput.value = '';
        expenseModalLabel.textContent = 'Add Expense';
        customContributorContainer.classList.add('d-none');
        customContributorInput.removeAttribute('required');
        expenseDateInput.value = new Date().toISOString().split('T')[0];
    });

    document.getElementById('openAddInvestmentBtn').addEventListener('click', () => {
        investmentForm.reset();
        investmentIdInput.value = '';
        investmentDateInput.value = new Date().toISOString().split('T')[0];
    });

    expenseForm.addEventListener('submit', (e) => {
        e.preventDefault();
        if (!expenseForm.checkValidity()) {
            expenseForm.classList.add('was-validated');
            return;
        }

        const id = expenseIdInput.value || 'exp_' + Date.now();
        const title = expenseTitleInput.value.trim();
        const amount = parseFloat(expenseAmountInput.value);
        
        let contributor = expenseContributorInput.value;
        if (contributor === 'Other') {
            contributor = customContributorInput.value.trim() || 'Other';
        }

        const category = expenseCategoryInput.value;
        const date = expenseDateInput.value;
        const paymentMethod = expensePaymentInput.value;
        const notes = expenseNotesInput.value.trim();

        if (expenseIdInput.value) {
            const index = expenses.findIndex(exp => exp.id === id);
            if (index !== -1) {
                expenses[index] = { ...expenses[index], title, amount, contributor, category, date, paymentMethod, notes };
                showToast('Expense updated successfully!');
            }
        } else {
            expenses.unshift({ id, title, amount, contributor, category, paymentMethod, date, notes, createdAt: Date.now() });
            showToast('Expense added successfully!');
        }

        saveExpenses();
        renderAll();
        expenseModal.hide();
    });

    // Income Form Submission
    incomeForm.addEventListener('submit', (e) => {
        e.preventDefault();
        if (!incomeForm.checkValidity()) {
            incomeForm.classList.add('was-validated');
            return;
        }

        const id = incomeIdInput.value || 'inc_' + Date.now();
        const title = incomeTitleInput.value.trim();
        const amount = parseFloat(incomeAmountInput.value);
        const receiver = incomeReceiverInput.value;
        const date = incomeDateInput.value;
        const notes = incomeNotesInput.value.trim();

        if (incomeIdInput.value) {
            const index = incomes.findIndex(inc => inc.id === id);
            if (index !== -1) {
                incomes[index] = { ...incomes[index], title, amount, receiver, date, notes };
                showToast('Income record updated successfully!');
            }
        } else {
            incomes.unshift({ id, title, amount, receiver, date, notes, createdAt: Date.now() });
            showToast('Income record added successfully!');
        }

        saveIncomes();
        renderAll();
        incomeModal.hide();
    });

    // Investment Form Submission
    investmentForm.addEventListener('submit', (e) => {
        e.preventDefault();
        if (!investmentForm.checkValidity()) {
            investmentForm.classList.add('was-validated');
            return;
        }

        const id = investmentIdInput.value || 'inv_' + Date.now();
        const title = investmentTitleInput.value.trim();
        const type = investmentTypeInput.value;
        const owner = investmentOwnerInput.value;
        const initialAmount = parseFloat(investmentAmountInput.value) || 0;
        const date = investmentDateInput.value;
        const notes = investmentNotesInput.value.trim();

        const existing = investments.find(inv => inv.id === id);
        if (existing) {
            existing.title = title;
            existing.type = type;
            existing.owner = owner;
            existing.date = date;
            existing.notes = notes;
            showToast('Investment updated successfully!');
        } else {
            const newInv = {
                id,
                title,
                type,
                owner,
                amount: initialAmount,
                date,
                notes,
                history: [{ type: 'Initial', amount: initialAmount, date, note: 'Initial deposit' }],
                createdAt: Date.now()
            };
            investments.unshift(newInv);
            showToast('Investment added successfully!');
        }

        saveInvestments();
        renderAll();
        investmentModal.hide();
    });

    // Investment Transaction Form (Deposit / Withdraw)
    investmentTxForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const id = txInvestmentId.value;
        const type = txType.value;
        const val = parseFloat(txAmount.value);
        const noteText = txNote.value.trim() || (type === 'Deposit' ? 'Funds added' : 'Funds withdrawn');

        const inv = investments.find(i => i.id === id);
        if (inv && val > 0) {
            if (type === 'Withdraw' && val > inv.amount) {
                showToast('Withdrawal amount cannot exceed current balance!', 'error');
                return;
            }

            const change = type === 'Deposit' ? val : -val;
            inv.amount += change;
            if (!inv.history) inv.history = [];
            inv.history.unshift({ type, amount: val, date: new Date().toISOString().split('T')[0], note: noteText });

            saveInvestments();
            renderAll();
            investmentTxModal.hide();
            showToast(`${type} of ${formatCurrency(val)} successful!`);
        }
    });

    budgetForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const val = parseFloat(budgetInput.value);
        if (val > 0) {
            monthlyBudget = val;
            saveBudget();
            renderDashboard();
            budgetModal.hide();
            showToast('Monthly budget updated!');
        }
    });

    clearCurrentMonthBtn.addEventListener('click', clearCurrentMonthData);
    downloadMonthlyReportBtn.addEventListener('click', downloadPdfReport);
    downloadReportFromTab.addEventListener('click', downloadPdfReport);
    settingsDownloadPdfBtn.addEventListener('click', downloadPdfReport);

    searchInput.addEventListener('input', renderExpensesList);
    filterCategory.addEventListener('change', renderExpensesList);
    filterContributor.addEventListener('change', renderExpensesList);
    filterMonth.addEventListener('change', renderExpensesList);
    sortBy.addEventListener('change', renderExpensesList);
    clearFiltersBtn.addEventListener('click', () => {
        searchInput.value = '';
        filterCategory.value = '';
        filterContributor.value = '';
        filterMonth.value = '';
        sortBy.value = 'newest';
        renderExpensesList();
    });

    document.getElementById('exportCsvBtn').addEventListener('click', exportToCSV);
    document.getElementById('exportJsonBtn').addEventListener('click', exportToJSON);
    document.getElementById('clearAllBtn').addEventListener('click', () => {
        if (confirm('Permanently delete all expenses, incomes, and investments?')) {
            expenses = [];
            incomes = [];
            investments = [];
            saveExpenses();
            saveIncomes();
            saveInvestments();
            renderAll();
            showToast('All data cleared.');
        }
    });
}

function initTheme() {
    const saved = localStorage.getItem('expensepro_theme') || 'light';
    document.documentElement.setAttribute('data-bs-theme', saved);
    themeToggle.checked = saved === 'dark';
}

function renderAll() {
    renderDashboard();
    renderExpensesList();
    renderIncomesList();
    renderInvestmentsList();
    renderDetailedSummary();
    updateFilterDropdowns();
    renderCharts();
}

function updateFilterDropdowns() {
    const allContributors = [...new Set([...defaultContributors, ...expenses.map(e => e.contributor)])].filter(Boolean);
    const currContrib = filterContributor.value;
    filterContributor.innerHTML = '<option value="">All Contributors</option>';
    allContributors.forEach(c => {
        const opt = document.createElement('option');
        opt.value = c;
        opt.textContent = c;
        if (c === currContrib) opt.selected = true;
        filterContributor.appendChild(opt);
    });

    const monthsSet = new Set();
    expenses.forEach(e => {
        if (e.date) {
            const d = new Date(e.date);
            monthsSet.add(`${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`);
        }
    });
    incomes.forEach(i => {
        if (i.date) {
            const d = new Date(i.date);
            monthsSet.add(`${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`);
        }
    });
    const currMonthVal = filterMonth.value;
    filterMonth.innerHTML = '<option value="">All Months</option>';
    Array.from(monthsSet).sort().reverse().forEach(m => {
        const [yr, mo] = m.split('-');
        const monthName = new Date(yr, mo - 1).toLocaleString('default', { month: 'long', year: 'numeric' });
        const opt = document.createElement('option');
        opt.value = m;
        opt.textContent = monthName;
        if (m === currMonthVal) opt.selected = true;
        filterMonth.appendChild(opt);
    });
}

function renderDashboard() {
    const now = new Date();
    const curMonth = now.getMonth();
    const curYear = now.getFullYear();
    const todayStr = now.toISOString().split('T')[0];

    let totalAll = 0, totalToday = 0, totalMonth = 0, totalMonthIncome = 0, totalInv = 0;
    let contributorTotals = {};

    expenses.forEach(exp => {
        const amt = parseFloat(exp.amount) || 0;
        totalAll += amt;
        const cName = exp.contributor || 'Other';
        contributorTotals[cName] = (contributorTotals[cName] || 0) + amt;

        const expDate = new Date(exp.date);
        if (exp.date === todayStr) totalToday += amt;
        if (expDate.getMonth() === curMonth && expDate.getFullYear() === curYear) totalMonth += amt;
    });

    incomes.forEach(inc => {
        const incDate = new Date(inc.date);
        if (incDate.getMonth() === curMonth && incDate.getFullYear() === curYear) {
            totalMonthIncome += parseFloat(inc.amount) || 0;
        }
    });

    investments.forEach(inv => {
        totalInv += parseFloat(inv.amount) || 0;
    });

    cardTotalExpenses.textContent = formatCurrency(totalAll);
    cardTodayExpenses.textContent = formatCurrency(totalToday);
    cardMonthExpenses.textContent = formatCurrency(totalMonth);
    cardMonthIncome.textContent = formatCurrency(totalMonthIncome);
    cardTotalInvestments.textContent = formatCurrency(totalInv);

    dashboardContributorsSummary.innerHTML = '';
    const sortedContributors = Object.entries(contributorTotals).sort((a, b) => b[1] - a[1]);
    if (sortedContributors.length === 0) {
        dashboardContributorsSummary.innerHTML = '<span class="text-muted small">No contributions yet.</span>';
    } else {
        sortedContributors.forEach(([name, amt]) => {
            dashboardContributorsSummary.innerHTML += `
                <div class="d-flex justify-content-between align-items-center">
                    <span class="fw-medium">${escapeHtml(name)}</span>
                    <span class="text-primary fw-bold">${formatCurrency(amt)}</span>
                </div>
            `;
        });
    }

    budgetTargetText.textContent = formatCurrency(monthlyBudget);
    budgetSpentText.textContent = formatCurrency(totalMonth);
    const pct = monthlyBudget > 0 ? Math.min(Math.round((totalMonth / monthlyBudget) * 100), 100) : 0;
    budgetProgressBar.style.width = `${pct}%`;
    budgetProgressBar.className = `progress-bar rounded-pill ${pct > 90 ? 'bg-danger' : 'bg-primary'}`;
    budgetStatusText.textContent = `${formatCurrency(monthlyBudget - totalMonth)} remaining this month.`;

    recentTableBody.innerHTML = '';
    const recent = [...expenses].slice(0, 5);
    if (recent.length === 0) {
        recentTableBody.innerHTML = `<tr><td colspan="6" class="text-center text-muted py-4">No transactions found.</td></tr>`;
    } else {
        recent.forEach(exp => {
            recentTableBody.innerHTML += `
                <tr>
                    <td class="fw-semibold">${escapeHtml(exp.title)}</td>
                    <td><span class="badge bg-indigo-subtle text-indigo px-3 py-2 rounded-pill">${escapeHtml(exp.contributor || 'Other')}</span></td>
                    <td><span class="badge bg-light text-dark px-3 py-2 rounded-pill border">${escapeHtml(exp.category)}</span></td>
                    <td class="text-muted small">${escapeHtml(exp.notes || '-')}</td>
                    <td class="text-muted">${exp.date}</td>
                    <td class="fw-bold">${formatCurrency(exp.amount)}</td>
                </tr>
            `;
        });
    }
}

function renderExpensesList() {
    const search = searchInput.value.toLowerCase().trim();
    const cat = filterCategory.value;
    const contributor = filterContributor.value;
    const monthFilter = filterMonth.value;
    const sort = sortBy.value;

    let filtered = expenses.filter(exp => {
        const matchesSearch = exp.title.toLowerCase().includes(search) || 
                              (exp.notes && exp.notes.toLowerCase().includes(search)) || 
                              (exp.contributor && exp.contributor.toLowerCase().includes(search));
        const matchesCat = !cat || exp.category === cat;
        const matchesContributor = !contributor || exp.contributor === contributor;
        
        let matchesMonth = true;
        if (monthFilter && exp.date) {
            matchesMonth = exp.date.startsWith(monthFilter);
        }
        return matchesSearch && matchesCat && matchesContributor && matchesMonth;
    });

    filtered.sort((a, b) => {
        if (sort === 'newest') return new Date(b.date) - new Date(a.date) || b.createdAt - a.createdAt;
        if (sort === 'oldest') return new Date(a.date) - new Date(b.date) || a.createdAt - b.createdAt;
        if (sort === 'highest') return b.amount - a.amount;
        if (sort === 'lowest') return a.amount - b.amount;
        return 0;
    });

    fullTableBody.innerHTML = '';
    if (filtered.length === 0) {
        emptyState.classList.remove('d-none');
    } else {
        emptyState.classList.add('d-none');
        filtered.forEach(exp => {
            fullTableBody.innerHTML += `
                <tr>
                    <td class="text-muted">${exp.date}</td>
                    <td class="fw-semibold">${escapeHtml(exp.title)}</td>
                    <td><span class="badge bg-indigo-subtle text-indigo px-3 py-2 rounded-pill">${escapeHtml(exp.contributor || 'Other')}</span></td>
                    <td><span class="badge bg-light text-dark px-3 py-2 rounded-pill border">${escapeHtml(exp.category)}</span></td>
                    <td>${escapeHtml(exp.paymentMethod)}</td>
                    <td class="text-muted small">${escapeHtml(exp.notes || '-')}</td>
                    <td class="fw-bold">${formatCurrency(exp.amount)}</td>
                    <td class="text-end">
                        <button class="btn btn-sm btn-light border me-1 rounded-3" onclick="editExpense('${exp.id}')" title="Edit"><i class="bi bi-pencil text-primary"></i></button>
                        <button class="btn btn-sm btn-light border rounded-3" onclick="deleteExpense('${exp.id}')" title="Delete"><i class="bi bi-trash text-danger"></i></button>
                    </td>
                </tr>
            `;
        });
    }
}

function renderIncomesList() {
    incomeTableBody.innerHTML = '';
    if (incomes.length === 0) {
        incomeEmptyState.classList.remove('d-none');
    } else {
        incomeEmptyState.classList.add('d-none');
        incomes.forEach(inc => {
            incomeTableBody.innerHTML += `
                <tr>
                    <td class="text-muted">${inc.date}</td>
                    <td class="fw-semibold">${escapeHtml(inc.title)}</td>
                    <td><span class="badge bg-success-subtle text-success px-3 py-2 rounded-pill">${escapeHtml(inc.receiver)}</span></td>
                    <td class="text-muted small">${escapeHtml(inc.notes || '-')}</td>
                    <td class="fw-bold text-success">${formatCurrency(inc.amount)}</td>
                    <td class="text-end">
                        <button class="btn btn-sm btn-light border me-1 rounded-3" onclick="editIncome('${inc.id}')" title="Edit"><i class="bi bi-pencil text-primary"></i></button>
                        <button class="btn btn-sm btn-light border rounded-3" onclick="deleteIncome('${inc.id}')" title="Delete"><i class="bi bi-trash text-danger"></i></button>
                    </td>
                </tr>
            `;
        });
    }
}

function editIncome(id) {
    const inc = incomes.find(i => i.id === id);
    if (!inc) return;

    incomeIdInput.value = inc.id;
    incomeTitleInput.value = inc.title;
    incomeAmountInput.value = inc.amount;
    incomeReceiverInput.value = inc.receiver || 'Manish';
    incomeDateInput.value = inc.date;
    incomeNotesInput.value = inc.notes || '';

    incomeModalLabel.textContent = 'Edit Money Given / Income';
    incomeModal.show();
}

function deleteIncome(id) {
    if (confirm('Delete this income record?')) {
        incomes = incomes.filter(i => i.id !== id);
        saveIncomes();
        renderAll();
        showToast('Income record deleted.');
    }
}

function renderInvestmentsList() {
    investmentsTableBody.innerHTML = '';
    if (investments.length === 0) {
        investmentEmptyState.classList.remove('d-none');
    } else {
        investmentEmptyState.classList.add('d-none');
        investments.forEach(inv => {
            investmentsTableBody.innerHTML += `
                <tr>
                    <td class="fw-semibold">
                        ${escapeHtml(inv.title)}
                        ${inv.notes ? '<br><small class="text-muted">' + escapeHtml(inv.notes) + '</small>' : ''}
                    </td>
                    <td><span class="badge bg-cyan-subtle text-cyan px-3 py-2 rounded-pill">${escapeHtml(inv.type)}</span></td>
                    <td><span class="badge bg-secondary-subtle text-dark px-3 py-2 rounded-pill">${escapeHtml(inv.owner)}</span></td>
                    <td class="fw-bold text-success">${formatCurrency(inv.amount)}</td>
                    <td class="text-muted">${inv.date}</td>
                    <td class="text-end">
                        <button class="btn btn-sm btn-outline-success rounded-pill px-3 me-1" onclick="openTxModal('${inv.id}', 'Deposit')" title="Deposit / Add Funds"><i class="bi bi-plus-lg me-1"></i> Add</button>
                        <button class="btn btn-sm btn-outline-warning rounded-pill px-3 me-1" onclick="openTxModal('${inv.id}', 'Withdraw')" title="Withdraw Funds"><i class="bi bi-dash-lg me-1"></i> Withdraw</button>
                        <button class="btn btn-sm btn-light border rounded-3 text-danger" onclick="deleteInvestment('${inv.id}')" title="Delete Asset"><i class="bi bi-trash"></i></button>
                    </td>
                </tr>
            `;
        });
    }
}

function openTxModal(id, type) {
    txInvestmentId.value = id;
    txType.value = type;
    txAmount.value = '';
    txNote.value = '';
    txModalTitle.textContent = `${type} Funds`;
    txSubmitBtn.textContent = type;
    txSubmitBtn.className = `btn btn-${type === 'Deposit' ? 'success' : 'warning'} rounded-pill w-100 py-2 shadow-sm`;
    investmentTxModal.show();
}

function deleteInvestment(id) {
    if (confirm('Are you sure you want to delete this investment asset?')) {
        investments = investments.filter(i => i.id !== id);
        saveInvestments();
        renderAll();
        showToast('Investment deleted.');
    }
}

function renderDetailedSummary() {
    detailedMonthlySummaryContainer.innerHTML = '';
    
    const grouped = {};
    expenses.forEach(e => {
        if (!e.date) return;
        const monthKey = e.date.substring(0, 7);
        if (!grouped[monthKey]) grouped[monthKey] = { expenses: [], incomes: [] };
        grouped[monthKey].expenses.push(e);
    });

    incomes.forEach(i => {
        if (!i.date) return;
        const monthKey = i.date.substring(0, 7);
        if (!grouped[monthKey]) grouped[monthKey] = { expenses: [], incomes: [] };
        grouped[monthKey].incomes.push(i);
    });

    const sortedMonths = Object.keys(grouped).sort().reverse();
    if (sortedMonths.length === 0) {
        detailedMonthlySummaryContainer.innerHTML = '<p class="text-muted">No monthly summary data available.</p>';
        return;
    }

    sortedMonths.forEach(mKey => {
        const [yr, mo] = mKey.split('-');
        const monthName = new Date(yr, mo - 1).toLocaleString('default', { month: 'long', year: 'numeric' });
        const monthData = grouped[mKey];
        const monthExpenseTotal = monthData.expenses.reduce((sum, e) => sum + e.amount, 0);
        const monthIncomeTotal = monthData.incomes.reduce((sum, i) => sum + i.amount, 0);

        const contribMap = {};
        monthData.expenses.forEach(e => {
            const c = e.contributor || 'Other';
            contribMap[c] = (contribMap[c] || 0) + e.amount;
        });

        let html = `
            <div class="card border p-4 shadow-xs rounded-4">
                <div class="d-flex justify-content-between align-items-center mb-3 flex-wrap gap-2">
                    <h5 class="fw-bold text-primary mb-0"><i class="bi bi-calendar-event me-2"></i>${monthName}</h5>
                    <div class="d-flex gap-2">
                        <span class="badge bg-success fs-6 px-3 py-2 rounded-pill">Money Given: ${formatCurrency(monthIncomeTotal)}</span>
                        <span class="badge bg-primary fs-6 px-3 py-2 rounded-pill">Spent: ${formatCurrency(monthExpenseTotal)}</span>
                    </div>
                </div>
                <div class="row g-4 mt-1">
                    <div class="col-md-5">
                        <h6 class="fw-semibold small text-muted mb-3 uppercase tracking-wide">Contributions This Month:</h6>
                        <ul class="list-group list-group-flush small mb-3">
        `;
        Object.entries(contribMap).forEach(([cName, cAmt]) => {
            html += `<li class="list-group-item d-flex justify-content-between align-items-center px-0 bg-transparent"><span>${escapeHtml(cName)}</span><strong class="text-primary">${formatCurrency(cAmt)}</strong></li>`;
        });
        html += `
                        </ul>
        `;
        if (monthData.incomes.length > 0) {
            html += `
                        <h6 class="fw-semibold small text-muted mb-3 uppercase tracking-wide">Money Given / Income Records:</h6>
                        <ul class="list-group list-group-flush small">
            `;
            monthData.incomes.forEach(i => {
                html += `<li class="list-group-item d-flex justify-content-between align-items-center px-0 bg-transparent"><span>${escapeHtml(i.title)} (${i.receiver})</span><strong class="text-success">${formatCurrency(i.amount)}</strong></li>`;
            });
            html += `</ul>`;
        }
        html += `
                    </div>
                    <div class="col-md-7">
                        <h6 class="fw-semibold small text-muted mb-3 uppercase tracking-wide">Expenses Transactions Log:</h6>
                        <div class="table-responsive" style="max-height: 220px; overflow-y: auto;">
                            <table class="table table-sm table-hover align-middle small mb-0">
                                <thead class="table-light">
                                    <tr><th>Date</th><th>Title</th><th>By</th><th>Category</th><th class="text-end">Amount</th></tr>
                                </thead>
                                <tbody>
        `;
        if (monthData.expenses.length === 0) {
            html += `<tr><td colspan="5" class="text-center text-muted">No expenses this month.</td></tr>`;
        } else {
            monthData.expenses.forEach(e => {
                html += `<tr><td>${e.date}</td><td>${escapeHtml(e.title)}</td><td><span class="badge bg-indigo-subtle text-indigo">${escapeHtml(e.contributor)}</span></td><td>${e.category}</td><td class="fw-bold text-end">${formatCurrency(e.amount)}</td></tr>`;
            });
        }
        html += `
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>
        `;
        detailedMonthlySummaryContainer.innerHTML += html;
    });
}

function clearCurrentMonthData() {
    const now = new Date();
    const curMonthPrefix = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
    const monthName = now.toLocaleString('default', { month: 'long', year: 'numeric' });

    if (confirm(`Are you sure you want to delete all expenses and income records for the current month (${monthName})? This action cannot be undone.`)) {
        expenses = expenses.filter(e => !e.date || !e.date.startsWith(curMonthPrefix));
        incomes = incomes.filter(i => !i.date || !i.date.startsWith(curMonthPrefix));
        saveExpenses();
        saveIncomes();
        renderAll();
        showToast(`Current month (${monthName}) data cleared successfully.`);
    }
}

function downloadPdfReport() {
    if (expenses.length === 0 && incomes.length === 0 && investments.length === 0) {
        showToast('No data available to generate report.', 'error');
        return;
    }
    window.print();
}

function editExpense(id) {
    const exp = expenses.find(e => e.id === id);
    if (!exp) return;

    expenseIdInput.value = exp.id;
    expenseTitleInput.value = exp.title;
    expenseAmountInput.value = exp.amount;
    
    if (defaultContributors.includes(exp.contributor)) {
        expenseContributorInput.value = exp.contributor;
        customContributorContainer.classList.add('d-none');
        customContributorInput.removeAttribute('required');
        customContributorInput.value = '';
    } else {
        expenseContributorInput.value = 'Other';
        customContributorContainer.classList.remove('d-none');
        customContributorInput.setAttribute('required', 'true');
        customContributorInput.value = exp.contributor || '';
    }

    expenseCategoryInput.value = exp.category;
    expenseDateInput.value = exp.date;
    expensePaymentInput.value = exp.paymentMethod || 'UPI';
    expenseNotesInput.value = exp.notes || '';

    expenseModalLabel.textContent = 'Edit Expense';
    expenseModal.show();
}

function deleteExpense(id) {
    if (confirm('Delete this expense?')) {
        expenses = expenses.filter(e => e.id !== id);
        saveExpenses();
        renderAll();
        showToast('Expense deleted.');
    }
}

function renderCharts() {
    const catTotals = {};
    expenses.forEach(e => catTotals[e.category] = (catTotals[e.category] || 0) + e.amount);

    const catCtx = document.getElementById('categoryChart').getContext('2d');
    if (categoryChartInstance) categoryChartInstance.destroy();
    categoryChartInstance = new Chart(catCtx, {
        type: 'doughnut',
        data: {
            labels: Object.keys(catTotals).length ? Object.keys(catTotals) : ['No Data'],
            datasets: [{ data: Object.values(catTotals).length ? Object.values(catTotals) : [1], backgroundColor: ['#6366f1', '#10b981', '#f59e0b', '#ef4444', '#3b82f6', '#8b5cf6', '#ec4899', '#14b8a6', '#64748b'], borderWidth: 0 }]
        },
        options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { position: 'bottom' } } }
    });

    const conTotals = {};
    expenses.forEach(e => {
        const cName = e.contributor || 'Other';
        conTotals[cName] = (conTotals[cName] || 0) + e.amount;
    });

    const conCtx = document.getElementById('contributorChart').getContext('2d');
    if (contributorChartInstance) contributorChartInstance.destroy();
    contributorChartInstance = new Chart(conCtx, {
        type: 'bar',
        data: {
            labels: Object.keys(conTotals).length ? Object.keys(conTotals) : ['No Data'],
            datasets: [{ label: 'Contribution Amount (₹)', data: Object.values(conTotals).length ? Object.values(conTotals) : [0], backgroundColor: '#10b981', borderRadius: 8 }]
        },
        options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } }, scales: { y: { beginAtZero: true } } }
    });
}

function exportToCSV() {
    if (expenses.length === 0 && incomes.length === 0) return showToast('No data to export.', 'error');
    let csv = 'Date,Type,Title,Name/Contributor,Category/Receiver,Payment,Amount,Notes\n';
    expenses.forEach(e => {
        csv += `${e.date},Expense,"${e.title}","${e.contributor}","${e.category}","${e.paymentMethod}",${e.amount},"${e.notes || ''}"\n`;
    });
    incomes.forEach(i => {
        csv += `${i.date},Income,"${i.title}","${i.receiver}",Income,-,${i.amount},"${i.notes || ''}"\n`;
    });
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'expensepro-data.csv';
    a.click();
    showToast('CSV exported successfully!');
}

function exportToJSON() {
    const backupData = { expenses, incomes, investments };
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(backupData, null, 2));
    const a = document.createElement('a');
    a.href = dataStr;
    a.download = 'expensepro-backup.json';
    a.click();
    showToast('JSON exported successfully!');
}

function escapeHtml(str) {
    if (!str) return '';
    return str.toString().replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#039;');
}