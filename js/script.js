let tasks = [];
        let filterMode = 'all'; // 'all', 'pending', 'completed'

        function addTask() {
            const taskInput = document.getElementById('taskInput');
            const dateInput = document.getElementById('dateInput');
            
            if (taskInput.value.trim() === '') {
                alert('Please enter a task');
                return;
            }

            const task = {
                id: Date.now(),
                name: taskInput.value.trim(),
                date: dateInput.value || new Date().toISOString().split('T')[0],
                completed: false
            };

            tasks.push(task);
            taskInput.value = '';
            dateInput.value = '';
            renderTasks();
        }

        function deleteTask(id) {
            tasks = tasks.filter(task => task.id !== id);
            renderTasks();
        }

        function toggleComplete(id) {
            const task = tasks.find(task => task.id === id);
            if (task) {
                task.completed = !task.completed;
                renderTasks();
            }
        }

        function deleteAllTasks() {
            if (tasks.length === 0) return;
            if (confirm('Are you sure you want to delete all tasks?')) {
                tasks = [];
                renderTasks();
            }
        }

        function filterTasks() {
            if (filterMode === 'all') {
                filterMode = 'pending';
            } else if (filterMode === 'pending') {
                filterMode = 'completed';
            } else {
                filterMode = 'all';
            }
            renderTasks();
        }

        function formatDate(dateString) {
            const date = new Date(dateString);
            const month = String(date.getMonth() + 1).padStart(2, '0');
            const day = String(date.getDate()).padStart(2, '0');
            const year = date.getFullYear();
            return `${month}/${day}/${year}`;
        }

        function renderTasks() {
            const taskList = document.getElementById('taskList');
            
            let filteredTasks = tasks;
            if (filterMode === 'pending') {
                filteredTasks = tasks.filter(task => !task.completed);
            } else if (filterMode === 'completed') {
                filteredTasks = tasks.filter(task => task.completed);
            }

            if (filteredTasks.length === 0) {
                taskList.innerHTML = '<div class="empty-state">No task found</div>';
                return;
            }

            taskList.innerHTML = filteredTasks.map(task => `
                <div class="task-item ${task.completed ? 'completed' : ''}">
                    <div class="task-name">${task.name}</div>
                    <div class="task-date">${formatDate(task.date)}</div>
                    <div>
                        <span class="task-status ${task.completed ? 'status-completed' : 'status-pending'}">
                            ${task.completed ? 'Completed' : 'Pending'}
                        </span>
                    </div>
                    <div class="task-actions">
                        <button class="btn-complete" onclick="toggleComplete(${task.id})" title="Toggle Complete">
                            ✓
                        </button>
                        <button class="btn-delete" onclick="deleteTask(${task.id})" title="Delete">
                            ✕
                        </button>
                    </div>
                </div>
            `).join('');
        }

        // Allow adding task with Enter key
        document.getElementById('taskInput').addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                addTask();
            }
        });

        // Initialize
        renderTasks();