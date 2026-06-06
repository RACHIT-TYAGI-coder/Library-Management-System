        // Data Storage
        let books = [];
        let members = [];
        let transactions = [];
        let bookIdCounter = 1;
        let memberIdCounter = 1001;
        let transactionIdCounter = 1;
        
        // Fine Settings (per day)
        const FINE_PER_DAY = 5; // $5 per day overdue
        const MAX_RENEWALS = 2; // Maximum 2 renewals per transaction

        // Load Sample Data
        function loadSampleData() {
            if (confirm('This will clear all existing data and load sample data. Continue?')) {
                // Reset counters
                bookIdCounter = 1;
                memberIdCounter = 1001;
                transactionIdCounter = 1;
                
                // Clear existing data
                books = [];
                members = [];
                transactions = [];
                
                // Sample Books
                const sampleBooks = [
                    { isbn: '978-0-123456-78-9', title: 'The Great Gatsby', author: 'F. Scott Fitzgerald', category: 'Fiction', totalCopies: 5, availableCopies: 2 },
                    { isbn: '978-0-987654-32-1', title: 'To Kill a Mockingbird', author: 'Harper Lee', category: 'Fiction', totalCopies: 4, availableCopies: 1 },
                    { isbn: '978-0-111222-33-4', title: '1984', author: 'George Orwell', category: 'Fiction', totalCopies: 6, availableCopies: 3 },
                    { isbn: '978-0-555666-77-8', title: 'A Brief History of Time', author: 'Stephen Hawking', category: 'Science', totalCopies: 3, availableCopies: 2 },
                    { isbn: '978-0-999888-77-6', title: 'The Innovator\'s Dilemma', author: 'Clayton Christensen', category: 'Technology', totalCopies: 4, availableCopies: 4 },
                    { isbn: '978-0-444555-66-7', title: 'Sapiens', author: 'Yuval Noah Harari', category: 'History', totalCopies: 5, availableCopies: 1 },
                    { isbn: '978-0-777888-99-0', title: 'Steve Jobs', author: 'Walter Isaacson', category: 'Biography', totalCopies: 3, availableCopies: 0 },
                    { isbn: '978-0-333444-55-6', title: 'The Art of War', author: 'Sun Tzu', category: 'Non-Fiction', totalCopies: 4, availableCopies: 3 },
                    { isbn: '978-0-222333-44-5', title: 'Pride and Prejudice', author: 'Jane Austen', category: 'Fiction', totalCopies: 5, availableCopies: 4 },
                    { isbn: '978-0-666777-88-9', title: 'Clean Code', author: 'Robert C. Martin', category: 'Technology', totalCopies: 3, availableCopies: 2 }
                ];
                
                sampleBooks.forEach(book => {
                    books.push({
                        id: bookIdCounter++,
                        ...book
                    });
                });
                
                // Sample Members
                const sampleMembers = [
                    { name: 'John Smith', email: 'john.smith@email.com', phone: '555-0101', type: 'Student', booksIssued: 2 },
                    { name: 'Emily Johnson', email: 'emily.j@email.com', phone: '555-0102', type: 'Faculty', booksIssued: 1 },
                    { name: 'Michael Brown', email: 'm.brown@email.com', phone: '555-0103', type: 'Student', booksIssued: 1 },
                    { name: 'Sarah Davis', email: 'sarah.davis@email.com', phone: '555-0104', type: 'Staff', booksIssued: 0 },
                    { name: 'David Wilson', email: 'd.wilson@email.com', phone: '555-0105', type: 'Public', booksIssued: 1 },
                    { name: 'Lisa Anderson', email: 'lisa.a@email.com', phone: '555-0106', type: 'Student', booksIssued: 0 },
                    { name: 'James Taylor', email: 'j.taylor@email.com', phone: '555-0107', type: 'Faculty', booksIssued: 0 }
                ];
                
                sampleMembers.forEach(member => {
                    members.push({
                        id: memberIdCounter++,
                        ...member
                    });
                });
                
                // Sample Transactions
                const today = new Date();
                const yesterday = new Date(today);
                yesterday.setDate(yesterday.getDate() - 1);
                const lastWeek = new Date(today);
                lastWeek.setDate(lastWeek.getDate() - 7);
                const twoWeeksAgo = new Date(today);
                twoWeeksAgo.setDate(twoWeeksAgo.getDate() - 14);
                const threeWeeksAgo = new Date(today);
                threeWeeksAgo.setDate(threeWeeksAgo.getDate() - 21);
                const nextWeek = new Date(today);
                nextWeek.setDate(nextWeek.getDate() + 7);
                const lastMonth = new Date(today);
                lastMonth.setDate(lastMonth.getDate() - 30);
                
                const sampleTransactions = [
                    {
                        bookId: 1,
                        bookTitle: 'The Great Gatsby',
                        memberId: 1001,
                        memberName: 'John Smith',
                        issueDate: twoWeeksAgo.toISOString().split('T')[0],
                        dueDate: lastWeek.toISOString().split('T')[0],
                        returnDate: null,
                        status: 'Overdue',
                        fine: 35,
                        finePaid: 0,
                        renewals: 0,
                        renewalHistory: []
                    },
                    {
                        bookId: 2,
                        bookTitle: 'To Kill a Mockingbird',
                        memberId: 1001,
                        memberName: 'John Smith',
                        issueDate: lastWeek.toISOString().split('T')[0],
                        dueDate: nextWeek.toISOString().split('T')[0],
                        returnDate: null,
                        status: 'Active',
                        fine: 0,
                        finePaid: 0,
                        renewals: 1,
                        renewalHistory: [yesterday.toISOString().split('T')[0]]
                    },
                    {
                        bookId: 3,
                        bookTitle: '1984',
                        memberId: 1002,
                        memberName: 'Emily Johnson',
                        issueDate: threeWeeksAgo.toISOString().split('T')[0],
                        dueDate: twoWeeksAgo.toISOString().split('T')[0],
                        returnDate: yesterday.toISOString().split('T')[0],
                        status: 'Returned',
                        fine: 35,
                        finePaid: 35,
                        renewals: 0,
                        renewalHistory: []
                    },
                    {
                        bookId: 7,
                        bookTitle: 'Steve Jobs',
                        memberId: 1003,
                        memberName: 'Michael Brown',
                        issueDate: lastWeek.toISOString().split('T')[0],
                        dueDate: nextWeek.toISOString().split('T')[0],
                        returnDate: null,
                        status: 'Active',
                        fine: 0,
                        finePaid: 0,
                        renewals: 0,
                        renewalHistory: []
                    },
                    {
                        bookId: 6,
                        bookTitle: 'Sapiens',
                        memberId: 1005,
                        memberName: 'David Wilson',
                        issueDate: lastMonth.toISOString().split('T')[0],
                        dueDate: threeWeeksAgo.toISOString().split('T')[0],
                        returnDate: lastWeek.toISOString().split('T')[0],
                        status: 'Returned',
                        fine: 70,
                        finePaid: 70,
                        renewals: 0,
                        renewalHistory: []
                    }
                ];
                
                sampleTransactions.forEach(transaction => {
                    transactions.push({
                        id: transactionIdCounter++,
                        ...transaction
                    });
                });
                
                // Update book available copies based on transactions
                transactions.forEach(t => {
                    if (t.status !== 'Returned') {
                        const book = books.find(b => b.id === t.bookId);
                        if (book) {
                            book.availableCopies--;
                        }
                    }
                });
                
                // Render everything
                renderBooks();
                renderMembers();
                renderTransactions();
                renderTransactionHistory();
                updateDashboard();
                
                alert('Sample data loaded successfully! You can now test all features.');
            }
        }

        // Tab Switching
        function switchTab(tabName) {
            const tabs = document.querySelectorAll('.tab');
            const contents = document.querySelectorAll('.tab-content');
            
            tabs.forEach(tab => tab.classList.remove('active'));
            contents.forEach(content => content.classList.remove('active'));
            
            event.target.classList.add('active');
            document.getElementById(tabName).classList.add('active');
            
            if (tabName === 'dashboard') {
                updateDashboard();
            } else if (tabName === 'transactions') {
                populateTransactionDropdowns();
                renderTransactions();
            } else if (tabName === 'history') {
                renderTransactionHistory();
            }
        }

        // Show Alert
        function showAlert(elementId, message, type) {
            const alertDiv = document.getElementById(elementId);
            alertDiv.innerHTML = `<div class="alert alert-${type}">${message}</div>`;
            setTimeout(() => {
                alertDiv.innerHTML = '';
            }, 3000);
        }

        // Add Book
        document.getElementById('addBookForm').addEventListener('submit', function(e) {
            e.preventDefault();
            
            const book = {
                id: bookIdCounter++,
                isbn: document.getElementById('bookISBN').value.trim(),
                title: document.getElementById('bookTitle').value.trim(),
                author: document.getElementById('bookAuthor').value.trim(),
                category: document.getElementById('bookCategory').value,
                totalCopies: parseInt(document.getElementById('bookCopies').value),
                availableCopies: parseInt(document.getElementById('bookCopies').value)
            };
            
            // Check for duplicate ISBN
            if (books.some(b => b.isbn === book.isbn)) {
                showAlert('bookAlert', 'A book with this ISBN already exists!', 'error');
                return;
            }
            
            books.push(book);
            showAlert('bookAlert', 'Book added successfully!', 'success');
            this.reset();
            renderBooks();
            updateDashboard();
        });

        // Render Books
        function renderBooks(searchQuery = '') {
            const tbody = document.getElementById('booksTable');
            const filteredBooks = books.filter(book => 
                book.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                book.author.toLowerCase().includes(searchQuery.toLowerCase()) ||
                book.isbn.toLowerCase().includes(searchQuery.toLowerCase())
            );
            
            if (filteredBooks.length === 0) {
                tbody.innerHTML = '<tr><td colspan="8" class="empty-state">No books found</td></tr>';
                return;
            }
            
            tbody.innerHTML = filteredBooks.map(book => `
                <tr>
                    <td>${book.isbn}</td>
                    <td>${book.title}</td>
                    <td>${book.author}</td>
                    <td>${book.category}</td>
                    <td>${book.totalCopies}</td>
                    <td>${book.availableCopies}</td>
                    <td>
                        <span class="status ${book.availableCopies > 0 ? 'status-available' : 'status-issued'}">
                            ${book.availableCopies > 0 ? 'Available' : 'All Issued'}
                        </span>
                    </td>
                    <td>
                        <div class="actions">
                            <button class="btn btn-primary btn-small" onclick="addCopies(${book.id})">Manage Copies</button>
                            <button class="btn btn-secondary btn-small" onclick="deleteBook(${book.id})">Delete</button>
                        </div>
                    </td>
                </tr>
            `).join('');
        }

        // Store current book ID for modal
        let currentBookId = null;

        // Open Manage Copies Modal
        function addCopies(id) {
            const book = books.find(b => b.id === id);
            if (!book) return;
            
            currentBookId = id;
            const issuedCopies = book.totalCopies - book.availableCopies;
            
            // Update modal content
            document.getElementById('manageCopiesBookInfo').innerHTML = `
                <h3>${book.title}</h3>
                <p><strong>Author:</strong> ${book.author}</p>
                <p><strong>ISBN:</strong> ${book.isbn}</p>
                <p><strong>Total Copies:</strong> ${book.totalCopies}</p>
                <p><strong>Available:</strong> ${book.availableCopies}</p>
                <p><strong>Currently Issued:</strong> ${issuedCopies}</p>
            `;
            
            // Reset input
            document.getElementById('copiesInput').value = '';
            document.getElementById('manageCopiesAlert').innerHTML = '';
            
            // Show modal
            document.getElementById('manageCopiesModal').style.display = 'block';
        }

        // Close Manage Copies Modal
        function closeManageCopiesModal() {
            document.getElementById('manageCopiesModal').style.display = 'none';
            currentBookId = null;
            document.getElementById('copiesInput').value = '';
            document.getElementById('manageCopiesAlert').innerHTML = '';
        }

        // Handle Add Copies
        function handleAddCopies() {
            if (!currentBookId) return;
            
            const book = books.find(b => b.id === currentBookId);
            if (!book) return;
            
            const copiesInput = document.getElementById('copiesInput').value.trim();
            const numCopies = parseInt(copiesInput);
            
            if (isNaN(numCopies) || numCopies <= 0) {
                showAlert('manageCopiesAlert', 'Please enter a valid number', 'error');
                return;
            }
            
            book.totalCopies += numCopies;
            book.availableCopies += numCopies;
            
            showAlert('manageCopiesAlert', `Added ${numCopies} copies successfully!`, 'success');
            document.getElementById('copiesInput').value = '';
            updateBookInfo(book);
            renderBooks();
            updateDashboard();
        }

        // Handle Remove Copies
        function handleRemoveCopies() {
            if (!currentBookId) return;
            
            const book = books.find(b => b.id === currentBookId);
            if (!book) return;
            
            const copiesInput = document.getElementById('copiesInput').value.trim();
            const copiesToRemove = parseInt(copiesInput);
            const issuedCopies = book.totalCopies - book.availableCopies;
            
            if (isNaN(copiesToRemove) || copiesToRemove <= 0) {
                showAlert('manageCopiesAlert', 'Please enter a valid number', 'error');
                return;
            }
            
            if (copiesToRemove > book.availableCopies) {
                showAlert('manageCopiesAlert', `Cannot remove ${copiesToRemove} copies. Only ${book.availableCopies} available.`, 'error');
                return;
            }
            
            book.totalCopies -= copiesToRemove;
            book.availableCopies -= copiesToRemove;
            
            showAlert('manageCopiesAlert', `Removed ${copiesToRemove} copies successfully!`, 'success');
            document.getElementById('copiesInput').value = '';
            updateBookInfo(book);
            renderBooks();
            updateDashboard();
        }

        // Update Book Info Display
        function updateBookInfo(book) {
            const issuedCopies = book.totalCopies - book.availableCopies;
            document.getElementById('manageCopiesBookInfo').innerHTML = `
                <h3>${book.title}</h3>
                <p><strong>Author:</strong> ${book.author}</p>
                <p><strong>ISBN:</strong> ${book.isbn}</p>
                <p><strong>Total Copies:</strong> ${book.totalCopies}</p>
                <p><strong>Available:</strong> ${book.availableCopies}</p>
                <p><strong>Currently Issued:</strong> ${issuedCopies}</p>
            `;
        }

        // Close modal when clicking outside
        window.onclick = function(event) {
            const modal = document.getElementById('manageCopiesModal');
            if (event.target === modal) {
                closeManageCopiesModal();
            }
        }

        // Delete Book
        function deleteBook(id) {
            if (confirm('Are you sure you want to delete this book?')) {
                books = books.filter(book => book.id !== id);
                renderBooks();
                updateDashboard();
            }
        }

        // Search Books
        document.getElementById('bookSearch').addEventListener('input', function(e) {
            renderBooks(e.target.value);
        });

        // Add Member
        document.getElementById('addMemberForm').addEventListener('submit', function(e) {
            e.preventDefault();
            
            const member = {
                id: memberIdCounter++,
                name: document.getElementById('memberName').value.trim(),
                email: document.getElementById('memberEmail').value.trim(),
                phone: document.getElementById('memberPhone').value.trim(),
                type: document.getElementById('memberType').value,
                booksIssued: 0
            };
            
            // Check for duplicate email
            if (members.some(m => m.email === member.email)) {
                showAlert('memberAlert', 'A member with this email already exists!', 'error');
                return;
            }
            
            members.push(member);
            showAlert('memberAlert', 'Member added successfully!', 'success');
            this.reset();
            renderMembers();
            updateDashboard();
        });

        // Render Members
        function renderMembers(searchQuery = '') {
            const tbody = document.getElementById('membersTable');
            const filteredMembers = members.filter(member => 
                member.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                member.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
                member.id.toString().includes(searchQuery)
            );
            
            if (filteredMembers.length === 0) {
                tbody.innerHTML = '<tr><td colspan="7" class="empty-state">No members found</td></tr>';
                return;
            }
            
            tbody.innerHTML = filteredMembers.map(member => `
                <tr>
                    <td>M${member.id}</td>
                    <td>${member.name}</td>
                    <td>${member.email}</td>
                    <td>${member.phone}</td>
                    <td>${member.type}</td>
                    <td>${member.booksIssued}</td>
                    <td>
                        <div class="actions">
                            <button class="btn btn-secondary btn-small" onclick="deleteMember(${member.id})">Delete</button>
                        </div>
                    </td>
                </tr>
            `).join('');
        }

        // Delete Member
        function deleteMember(id) {
            const member = members.find(m => m.id === id);
            if (member.booksIssued > 0) {
                alert('Cannot delete member with active book issues!');
                return;
            }
            
            if (confirm('Are you sure you want to delete this member?')) {
                members = members.filter(m => m.id !== id);
                renderMembers();
                updateDashboard();
            }
        }

        // Search Members
        document.getElementById('memberSearch').addEventListener('input', function(e) {
            renderMembers(e.target.value);
        });

        // Populate Transaction Dropdowns
        function populateTransactionDropdowns() {
            const memberSelect = document.getElementById('issueMember');
            const bookSelect = document.getElementById('issueBook');
            
            memberSelect.innerHTML = '<option value="">-- Select Member --</option>' +
                members.map(m => `<option value="${m.id}">M${m.id} - ${m.name}</option>`).join('');
            
            const availableBooks = books.filter(b => b.availableCopies > 0);
            bookSelect.innerHTML = '<option value="">-- Select Book --</option>' +
                availableBooks.map(b => `<option value="${b.id}">${b.title} (${b.availableCopies} available)</option>`).join('');
        }

        // Set default dates
        document.addEventListener('DOMContentLoaded', function() {
            const today = new Date();
            const dueDate = new Date(today);
            dueDate.setDate(dueDate.getDate() + 14); // 2 weeks default
            
            document.getElementById('issueDate').valueAsDate = today;
            document.getElementById('dueDate').valueAsDate = dueDate;
        });

        // Issue Book
        document.getElementById('issueBookForm').addEventListener('submit', function(e) {
            e.preventDefault();
            
            const memberId = parseInt(document.getElementById('issueMember').value);
            const bookId = parseInt(document.getElementById('issueBook').value);
            const issueDate = document.getElementById('issueDate').value;
            const dueDate = document.getElementById('dueDate').value;
            
            if (!memberId || !bookId) {
                showAlert('issueAlert', 'Please select both member and book!', 'error');
                return;
            }
            
            const member = members.find(m => m.id === memberId);
            const book = books.find(b => b.id === bookId);
            
            if (book.availableCopies === 0) {
                showAlert('issueAlert', 'No copies available for this book!', 'error');
                return;
            }
            
            const transaction = {
                id: transactionIdCounter++,
                bookId: bookId,
                bookTitle: book.title,
                memberId: memberId,
                memberName: member.name,
                issueDate: issueDate,
                dueDate: dueDate,
                returnDate: null,
                status: 'Active',
                fine: 0,
                finePaid: 0,
                renewals: 0,
                renewalHistory: []
            };
            
            // Check if overdue
            const today = new Date().toISOString().split('T')[0];
            if (dueDate < today) {
                transaction.status = 'Overdue';
            }
            
            transactions.push(transaction);
            book.availableCopies--;
            member.booksIssued++;
            
            showAlert('issueAlert', 'Book issued successfully!', 'success');
            this.reset();
            const todayDate = new Date();
            const futureDueDate = new Date(todayDate);
            futureDueDate.setDate(futureDueDate.getDate() + 14);
            document.getElementById('issueDate').valueAsDate = todayDate;
            document.getElementById('dueDate').valueAsDate = futureDueDate;
            
            renderTransactions();
            renderBooks();
            renderMembers();
            updateDashboard();
            populateTransactionDropdowns();
        });

        // Calculate Fine
        function calculateFine(transaction) {
            const today = new Date();
            const dueDate = new Date(transaction.dueDate);
            
            if (transaction.status === 'Returned' || transaction.status === 'Active') {
                const returnDate = transaction.returnDate ? new Date(transaction.returnDate) : today;
                const daysDiff = Math.floor((returnDate - dueDate) / (1000 * 60 * 60 * 24));
                
                if (daysDiff > 0) {
                    return daysDiff * FINE_PER_DAY;
                }
            }
            return 0;
        }

        // Calculate Days Overdue
        function getDaysOverdue(dueDate) {
            const today = new Date();
            const due = new Date(dueDate);
            const daysDiff = Math.floor((today - due) / (1000 * 60 * 60 * 24));
            return daysDiff > 0 ? daysDiff : 0;
        }

        // Return Book
        function returnBook(transactionId) {
            const transaction = transactions.find(t => t.id === transactionId);
            const book = books.find(b => b.id === transaction.bookId);
            const member = members.find(m => m.id === transaction.memberId);
            
            transaction.returnDate = new Date().toISOString().split('T')[0];
            transaction.status = 'Returned';
            transaction.fine = calculateFine(transaction);
            
            // Ask if fine is paid
            if (transaction.fine > 0) {
                const paid = confirm(`Fine of $${transaction.fine} calculated. Has the fine been paid?`);
                transaction.finePaid = paid ? transaction.fine : 0;
            }
            
            book.availableCopies++;
            member.booksIssued--;
            
            renderTransactions();
            renderTransactionHistory();
            renderBooks();
            renderMembers();
            updateDashboard();
        }

        // Renew Book
        function renewBook(transactionId) {
            const transaction = transactions.find(t => t.id === transactionId);
            
            if (transaction.renewals >= MAX_RENEWALS) {
                showAlert('issueAlert', `Maximum renewals (${MAX_RENEWALS}) reached for this transaction!`, 'error');
                return;
            }
            
            if (transaction.status === 'Overdue') {
                const payFine = confirm(`This book is overdue. Fine: $${transaction.fine}. Do you want to pay the fine and renew?`);
                if (!payFine) {
                    return;
                }
                transaction.finePaid = transaction.fine;
            }
            
            // Extend due date by 14 days
            const currentDueDate = new Date(transaction.dueDate);
            currentDueDate.setDate(currentDueDate.getDate() + 14);
            transaction.dueDate = currentDueDate.toISOString().split('T')[0];
            transaction.renewals++;
            transaction.renewalHistory.push(new Date().toISOString().split('T')[0]);
            transaction.status = 'Active';
            transaction.fine = 0; // Reset fine after renewal
            
            showAlert('issueAlert', `Book renewed successfully! New due date: ${transaction.dueDate}`, 'success');
            renderTransactions();
            renderTransactionHistory();
            updateDashboard();
        }

        // Render Transactions
        function renderTransactions() {
            const tbody = document.getElementById('transactionsTable');
            const searchQuery = document.getElementById('transactionSearch')?.value || '';
            const statusFilter = document.getElementById('transactionStatusFilter')?.value || 'all';
            
            let activeTransactions = transactions.filter(t => t.status !== 'Returned');
            
            // Apply search filter
            if (searchQuery) {
                activeTransactions = activeTransactions.filter(t =>
                    t.bookTitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
                    t.memberName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                    t.id.toString().includes(searchQuery)
                );
            }
            
            // Apply status filter
            if (statusFilter !== 'all') {
                activeTransactions = activeTransactions.filter(t => t.status === statusFilter);
            }
            
            if (activeTransactions.length === 0) {
                tbody.innerHTML = '<tr><td colspan="9" class="empty-state">No active transactions</td></tr>';
                return;
            }
            
            // Update overdue status and calculate fines
            const today = new Date().toISOString().split('T')[0];
            activeTransactions.forEach(t => {
                if (t.dueDate < today && t.status === 'Active') {
                    t.status = 'Overdue';
                }
                t.fine = calculateFine(t);
            });
            
            tbody.innerHTML = activeTransactions.map(t => {
                const daysOverdue = getDaysOverdue(t.dueDate);
                return `
                <tr>
                    <td>T${t.id}</td>
                    <td>${t.bookTitle}</td>
                    <td>${t.memberName} (M${t.memberId})</td>
                    <td>${t.issueDate}</td>
                    <td>${t.dueDate}</td>
                    <td>${daysOverdue > 0 ? daysOverdue : '-'}</td>
                    <td>$${t.fine > 0 ? t.fine : 0}</td>
                    <td>
                        <span class="status ${t.status === 'Overdue' ? 'status-overdue' : 'status-issued'}">
                            ${t.status}
                        </span>
                    </td>
                    <td>
                        <div class="actions">
                            ${t.renewals < MAX_RENEWALS ? `<button class="btn btn-secondary btn-small" onclick="renewBook(${t.id})">Renew</button>` : ''}
                            <button class="btn btn-primary btn-small" onclick="returnBook(${t.id})">Return</button>
                        </div>
                    </td>
                </tr>
            `;
            }).join('');
        }

        // Render Transaction History
        function renderTransactionHistory() {
            const tbody = document.getElementById('historyTable');
            const searchQuery = document.getElementById('historySearch')?.value || '';
            const statusFilter = document.getElementById('historyStatusFilter')?.value || 'all';
            const dateFrom = document.getElementById('historyDateFrom')?.value || '';
            const dateTo = document.getElementById('historyDateTo')?.value || '';
            
            let allTransactions = [...transactions];
            
            // Apply search filter
            if (searchQuery) {
                allTransactions = allTransactions.filter(t =>
                    t.bookTitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
                    t.memberName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                    t.id.toString().includes(searchQuery)
                );
            }
            
            // Apply status filter
            if (statusFilter !== 'all') {
                allTransactions = allTransactions.filter(t => t.status === statusFilter);
            }
            
            // Apply date range filter
            if (dateFrom) {
                allTransactions = allTransactions.filter(t => t.issueDate >= dateFrom);
            }
            if (dateTo) {
                allTransactions = allTransactions.filter(t => t.issueDate <= dateTo);
            }
            
            // Sort by most recent first
            allTransactions.sort((a, b) => new Date(b.issueDate) - new Date(a.issueDate));
            
            if (allTransactions.length === 0) {
                tbody.innerHTML = '<tr><td colspan="9" class="empty-state">No transaction history found</td></tr>';
                return;
            }
            
            tbody.innerHTML = allTransactions.map(t => {
                // Calculate fine for returned books
                if (t.status === 'Returned' && !t.fine) {
                    t.fine = calculateFine(t);
                }
                
                return `
                <tr>
                    <td>T${t.id}</td>
                    <td>${t.bookTitle}</td>
                    <td>${t.memberName} (M${t.memberId})</td>
                    <td>${t.issueDate}</td>
                    <td>${t.dueDate}</td>
                    <td>${t.returnDate || '-'}</td>
                    <td>$${t.finePaid || 0}</td>
                    <td>${t.renewals || 0}</td>
                    <td>
                        <span class="status ${
                            t.status === 'Returned' ? 'status-available' :
                            t.status === 'Overdue' ? 'status-overdue' : 'status-issued'
                        }">
                            ${t.status}
                        </span>
                    </td>
                </tr>
            `;
            }).join('');
        }

        // Update Dashboard
        function updateDashboard() {
            document.getElementById('totalBooks').textContent = books.reduce((sum, book) => sum + book.totalCopies, 0);
            document.getElementById('availableBooks').textContent = books.reduce((sum, book) => sum + book.availableCopies, 0);
            document.getElementById('totalMembers').textContent = members.length;
            document.getElementById('issuedBooks').textContent = transactions.filter(t => t.status !== 'Returned').length;
            
            // Recent transactions
            const recentTbody = document.getElementById('recentTransactions');
            const recentTransactions = transactions.slice(-5).reverse();
            
            if (recentTransactions.length === 0) {
                recentTbody.innerHTML = '<tr><td colspan="5" class="empty-state">No transactions yet</td></tr>';
                return;
            }
            
            recentTbody.innerHTML = recentTransactions.map(t => `
                <tr>
                    <td>${t.bookTitle}</td>
                    <td>${t.memberName}</td>
                    <td>${t.issueDate}</td>
                    <td>${t.dueDate}</td>
                    <td>
                        <span class="status ${
                            t.status === 'Returned' ? 'status-available' :
                            t.status === 'Overdue' ? 'status-overdue' : 'status-issued'
                        }">
                            ${t.status}
                        </span>
                    </td>
                </tr>
            `).join('');
        }

        // Search and Filter Event Listeners
        document.addEventListener('DOMContentLoaded', function() {
            // Transaction search and filter
            const transactionSearch = document.getElementById('transactionSearch');
            const transactionStatusFilter = document.getElementById('transactionStatusFilter');
            
            if (transactionSearch) {
                transactionSearch.addEventListener('input', renderTransactions);
            }
            if (transactionStatusFilter) {
                transactionStatusFilter.addEventListener('change', renderTransactions);
            }
            
            // History search and filter
            const historySearch = document.getElementById('historySearch');
            const historyStatusFilter = document.getElementById('historyStatusFilter');
            const historyDateFrom = document.getElementById('historyDateFrom');
            const historyDateTo = document.getElementById('historyDateTo');
            
            if (historySearch) {
                historySearch.addEventListener('input', renderTransactionHistory);
            }
            if (historyStatusFilter) {
                historyStatusFilter.addEventListener('change', renderTransactionHistory);
            }
            if (historyDateFrom) {
                historyDateFrom.addEventListener('change', renderTransactionHistory);
            }
            if (historyDateTo) {
                historyDateTo.addEventListener('change', renderTransactionHistory);
            }
        });

        updateDashboard(); 