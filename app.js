// Ultra-modern Madrasati Humanization Checklist Application
class ModernMadrasatiApp {
    constructor() {
        this.data = {
            categories: [
                {
                    id: "islamic_values",
                    name: "Islamic Values Integration",
                    priority: "Critical",
                    description: "System respects Islamic principles including prayer times, cultural sensitivity, and ethical data handling",
                    requirements: [
                        {
                            id: "prayer_time",
                            text: "Prayer time awareness implemented",
                            compliant: false,
                            notes: "",
                            recommendation: "Implement prayer time API integration with automatic system scheduling"
                        },
                        {
                            id: "halal_filtering",
                            text: "Halal content filtering active",
                            compliant: true,
                            notes: "Content filtering system operational",
                            recommendation: ""
                        },
                        {
                            id: "privacy_ethics",
                            text: "Privacy protection according to Islamic ethics",
                            compliant: true,
                            notes: "Data handling follows Islamic guidelines",
                            recommendation: ""
                        },
                        {
                            id: "gender_appropriate",
                            text: "Gender-appropriate interaction design",
                            compliant: false,
                            notes: "",
                            recommendation: "Review UI design for gender sensitivity in Saudi context"
                        },
                        {
                            id: "arabic_support",
                            text: "Arabic language support comprehensive",
                            compliant: true,
                            notes: "Full Arabic UI and RTL support",
                            recommendation: ""
                        }
                    ]
                },
                {
                    id: "failure_ux",
                    name: "User Experience During Failures",
                    priority: "High",
                    description: "Students and teachers receive clear, helpful communication during service disruptions",
                    requirements: [
                        {
                            id: "clear_errors",
                            text: "Clear error messages in Arabic and English",
                            compliant: false,
                            notes: "",
                            recommendation: "Develop user-friendly error message system with context-aware explanations"
                        },
                        {
                            id: "recovery_time",
                            text: "Estimated recovery time provided",
                            compliant: true,
                            notes: "System shows estimated fix times",
                            recommendation: ""
                        },
                        {
                            id: "alternative_paths",
                            text: "Alternative learning paths suggested",
                            compliant: false,
                            notes: "",
                            recommendation: "Create fallback learning resources and offline alternatives"
                        },
                        {
                            id: "offline_content",
                            text: "Offline content availability",
                            compliant: false,
                            notes: "",
                            recommendation: "Implement offline content caching for essential materials"
                        },
                        {
                            id: "progress_preservation",
                            text: "Progress preservation during failures",
                            compliant: true,
                            notes: "Auto-save functionality works",
                            recommendation: ""
                        }
                    ]
                },
                {
                    id: "accessibility",
                    name: "Educational Accessibility",
                    priority: "High",
                    description: "System is accessible to students with diverse needs and abilities",
                    requirements: [
                        {
                            id: "screen_reader",
                            text: "Screen reader compatibility",
                            compliant: false,
                            notes: "",
                            recommendation: "Conduct accessibility audit and implement WCAG 2.1 AA compliance"
                        },
                        {
                            id: "high_contrast",
                            text: "High contrast mode available",
                            compliant: true,
                            notes: "High contrast theme implemented",
                            recommendation: ""
                        },
                        {
                            id: "keyboard_nav",
                            text: "Keyboard navigation support",
                            compliant: true,
                            notes: "Full keyboard navigation available",
                            recommendation: ""
                        },
                        {
                            id: "text_size",
                            text: "Text size adjustment options",
                            compliant: true,
                            notes: "Multiple font size options",
                            recommendation: ""
                        },
                        {
                            id: "slow_internet",
                            text: "Slow internet connection optimization",
                            compliant: false,
                            notes: "",
                            recommendation: "Optimize for low-bandwidth connections in rural areas"
                        }
                    ]
                },
                {
                    id: "teacher_support",
                    name: "Teacher Support Systems",
                    priority: "Medium",
                    description: "Educators receive adequate training and support for reliability procedures",
                    requirements: [
                        {
                            id: "arabic_docs",
                            text: "Clear documentation in Arabic",
                            compliant: true,
                            notes: "Complete Arabic documentation available",
                            recommendation: ""
                        },
                        {
                            id: "failure_training",
                            text: "Training materials for system failures",
                            compliant: false,
                            notes: "",
                            recommendation: "Create comprehensive training program with hands-on workshops"
                        },
                        {
                            id: "teacher_helpdesk",
                            text: "24/7 teacher helpdesk available",
                            compliant: true,
                            notes: "Help desk operational",
                            recommendation: ""
                        },
                        {
                            id: "backup_resources",
                            text: "Backup teaching resources provided",
                            compliant: false,
                            notes: "",
                            recommendation: "Develop offline teaching resource packages"
                        },
                        {
                            id: "recovery_guides",
                            text: "Recovery procedure guides accessible",
                            compliant: true,
                            notes: "Step-by-step recovery guides available",
                            recommendation: ""
                        }
                    ]
                },
                {
                    id: "student_comm",
                    name: "Student Communication",
                    priority: "Medium",
                    description: "Clear, age-appropriate communication with students during system issues",
                    requirements: [
                        {
                            id: "age_appropriate",
                            text: "Age-appropriate error explanations",
                            compliant: false,
                            notes: "",
                            recommendation: "Develop age-specific error message templates"
                        },
                        {
                            id: "reassuring_tone",
                            text: "Reassuring tone in system messages",
                            compliant: true,
                            notes: "Messages use supportive language",
                            recommendation: ""
                        },
                        {
                            id: "multiple_channels",
                            text: "Multiple communication channels",
                            compliant: true,
                            notes: "Email, SMS, and in-app notifications",
                            recommendation: ""
                        },
                        {
                            id: "parent_notification",
                            text: "Parent notification system",
                            compliant: false,
                            notes: "",
                            recommendation: "Implement parent alert system for system issues"
                        },
                        {
                            id: "study_guidance",
                            text: "Study continuation guidance",
                            compliant: true,
                            notes: "Alternative study methods provided",
                            recommendation: ""
                        }
                    ]
                },
                {
                    id: "cultural_context",
                    name: "Saudi Cultural Context",
                    priority: "Medium",
                    description: "System design respects and incorporates Saudi cultural values",
                    requirements: [
                        {
                            id: "saudi_calendar",
                            text: "Saudi national calendar integration",
                            compliant: true,
                            notes: "Hijri calendar integrated",
                            recommendation: ""
                        },
                        {
                            id: "holiday_awareness",
                            text: "Local holiday awareness",
                            compliant: true,
                            notes: "All Saudi holidays recognized",
                            recommendation: ""
                        },
                        {
                            id: "dialect_support",
                            text: "Regional dialect support",
                            compliant: false,
                            notes: "",
                            recommendation: "Add support for major Saudi regional dialects"
                        },
                        {
                            id: "traditional_respect",
                            text: "Traditional learning method respect",
                            compliant: true,
                            notes: "Traditional pedagogical approaches honored",
                            recommendation: ""
                        },
                        {
                            id: "community_involvement",
                            text: "Community involvement features",
                            compliant: false,
                            notes: "",
                            recommendation: "Enhance community and family engagement features"
                        }
                    ]
                }
            ]
        };
        
        this.currentSection = 'dashboard';
        this.isDrawerOpen = false;
        this.isFabMenuOpen = false;
        this.searchQuery = '';
        this.currentTheme = this.getSystemTheme();
        
        this.init();
    }

    init() {
        this.detectSystemTheme();
        this.setupEventListeners();
        this.renderDashboard();
        this.renderAssessmentSections();
        this.updateMetrics();
        this.setupKeyboardNavigation();
        this.showSection('dashboard');
        
        // Trigger initial animations
        requestAnimationFrame(() => {
            this.animateMetricCards();
        });
    }

    getSystemTheme() {
        return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    }

    detectSystemTheme() {
        const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
        document.documentElement.setAttribute('data-theme', this.currentTheme);
        
        mediaQuery.addEventListener('change', (e) => {
            if (!localStorage.getItem('manual-theme')) {
                this.currentTheme = e.matches ? 'dark' : 'light';
                document.documentElement.setAttribute('data-theme', this.currentTheme);
                this.updateThemeIcon();
            }
        });
    }

    setupEventListeners() {
        // Sidebar rail interactions
        document.getElementById('railToggle').addEventListener('click', () => this.toggleDrawer());
        document.getElementById('drawerClose').addEventListener('click', () => this.closeDrawer());
        
        // Navigation
        document.querySelectorAll('.rail-item, .drawer-item').forEach(item => {
            item.addEventListener('click', (e) => {
                e.preventDefault();
                const section = item.dataset.section;
                if (section) {
                    this.showSection(section);
                    this.closeDrawer();
                }
            });
        });

        // Theme toggle
        document.getElementById('themeToggle').addEventListener('click', () => this.toggleTheme());

        // Search functionality
        document.getElementById('searchInput').addEventListener('input', (e) => {
            this.searchQuery = e.target.value.toLowerCase();
            this.filterRequirements();
        });

        // Export button - now exports JSON
        document.getElementById('exportBtn').addEventListener('click', () => this.exportJSON());

        // FAB interactions
        document.getElementById('fab').addEventListener('click', () => this.toggleFabMenu());
        
        document.querySelectorAll('.fab-action').forEach(action => {
            action.addEventListener('click', (e) => {
                const actionType = action.dataset.action;
                this.handleFabAction(actionType);
                this.closeFabMenu();
            });
        });

        // Modal interactions
        document.getElementById('closeModal').addEventListener('click', () => this.closeModal());
        document.getElementById('reportModal').addEventListener('click', (e) => {
            if (e.target.id === 'reportModal') this.closeModal();
        });

        // Modal action buttons
        document.getElementById('printReport').addEventListener('click', () => this.printReport());
        document.getElementById('downloadReport').addEventListener('click', () => this.downloadReport());

        // Close drawer when clicking outside
        document.addEventListener('click', (e) => {
            const drawer = document.getElementById('sidebarDrawer');
            const rail = document.getElementById('sidebarRail');
            if (this.isDrawerOpen && !drawer.contains(e.target) && !rail.contains(e.target)) {
                this.closeDrawer();
            }
        });

        // Close FAB menu when clicking outside
        document.addEventListener('click', (e) => {
            const fabContainer = document.querySelector('.fab-container');
            if (this.isFabMenuOpen && !fabContainer.contains(e.target)) {
                this.closeFabMenu();
            }
        });

        // Dynamic requirement interactions will be set up when sections are rendered
    }

    setupKeyboardNavigation() {
        document.addEventListener('keydown', (e) => {
            // Escape key handlers
            if (e.key === 'Escape') {
                if (document.getElementById('reportModal').classList.contains('hidden') === false) {
                    this.closeModal();
                } else if (this.isDrawerOpen) {
                    this.closeDrawer();
                } else if (this.isFabMenuOpen) {
                    this.closeFabMenu();
                }
                return;
            }

            // Command/Ctrl + K for search
            if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
                e.preventDefault();
                document.getElementById('searchInput').focus();
                return;
            }

            // Arrow key navigation for rail items (when focused)
            if (e.target.classList.contains('rail-item')) {
                const items = [...document.querySelectorAll('.rail-item')];
                const currentIndex = items.indexOf(e.target);
                
                if (e.key === 'ArrowDown' && currentIndex < items.length - 1) {
                    e.preventDefault();
                    items[currentIndex + 1].focus();
                } else if (e.key === 'ArrowUp' && currentIndex > 0) {
                    e.preventDefault();
                    items[currentIndex - 1].focus();
                } else if (e.key === 'Enter') {
                    e.preventDefault();
                    e.target.click();
                }
            }
        });
    }

    toggleDrawer() {
        this.isDrawerOpen = !this.isDrawerOpen;
        const drawer = document.getElementById('sidebarDrawer');
        drawer.classList.toggle('open', this.isDrawerOpen);
    }

    closeDrawer() {
        this.isDrawerOpen = false;
        document.getElementById('sidebarDrawer').classList.remove('open');
    }

    toggleTheme() {
        this.currentTheme = this.currentTheme === 'dark' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', this.currentTheme);
        this.updateThemeIcon();
        
        // Store manual theme preference
        localStorage.setItem('manual-theme', this.currentTheme);
        
        this.showToast('Theme switched to ' + this.currentTheme + ' mode', 'success');
    }

    updateThemeIcon() {
        const icon = document.querySelector('#themeToggle i');
        icon.className = this.currentTheme === 'dark' ? 'ri-sun-line' : 'ri-moon-line';
    }

    toggleFabMenu() {
        this.isFabMenuOpen = !this.isFabMenuOpen;
        const menu = document.getElementById('fabMenu');
        const fab = document.getElementById('fab');
        
        menu.classList.toggle('open', this.isFabMenuOpen);
        fab.style.transform = this.isFabMenuOpen ? 'rotate(45deg) scale(1.1)' : 'rotate(0deg) scale(1)';
    }

    closeFabMenu() {
        this.isFabMenuOpen = false;
        document.getElementById('fabMenu').classList.remove('open');
        document.getElementById('fab').style.transform = 'rotate(0deg) scale(1)';
    }

    handleFabAction(actionType) {
        switch (actionType) {
            case 'save':
                this.saveAssessment();
                break;
            case 'export':
                this.generateReport();
                break;
            case 'share':
                this.shareAssessment();
                break;
        }
    }

    showSection(sectionId) {
        // Update active states in navigation
        document.querySelectorAll('.rail-item, .drawer-item').forEach(item => {
            item.classList.remove('active');
            if (item.dataset.section === sectionId) {
                item.classList.add('active');
            }
        });

        // Update breadcrumb
        const breadcrumb = document.getElementById('currentBreadcrumb');
        if (sectionId === 'dashboard') {
            breadcrumb.textContent = 'Dashboard';
        } else {
            const category = this.data.categories.find(c => c.id === sectionId);
            breadcrumb.textContent = category ? category.name : 'Dashboard';
        }

        // Show/hide content sections
        document.querySelectorAll('.content-section').forEach(section => {
            section.classList.remove('active');
        });

        if (sectionId === 'dashboard') {
            document.getElementById('dashboard-section').classList.add('active');
        } else {
            const targetSection = document.getElementById(`${sectionId}-section`);
            if (targetSection) {
                targetSection.classList.add('active');
            }
        }

        this.currentSection = sectionId;
    }

    renderDashboard() {
        this.renderCategoryCards();
        this.updateProgressRings();
    }

    renderCategoryCards() {
        const container = document.getElementById('categoryGrid');
        container.innerHTML = '';

        this.data.categories.forEach(category => {
            const completion = this.calculateCategoryCompletion(category);
            const card = document.createElement('div');
            card.className = `category-card ${category.priority.toLowerCase()}`;
            card.setAttribute('data-category', category.id);
            card.style.cursor = 'pointer';

            card.innerHTML = `
                <div class="category-header-card">
                    <div class="category-info-card">
                        <h3>${category.name}</h3>
                        <p class="category-description-card">${category.description}</p>
                        <span class="priority-chip ${category.priority.toLowerCase()}">${category.priority}</span>
                    </div>
                </div>
                <div class="category-stats">
                    <div class="completion-display">
                        <div class="completion-value">${completion}%</div>
                        <div class="completion-label-card">Complete</div>
                    </div>
                </div>
                <div class="progress-bar-mini">
                    <div class="progress-fill-mini" style="width: ${completion}%"></div>
                </div>
            `;

            card.addEventListener('click', () => {
                this.showSection(category.id);
            });

            container.appendChild(card);
        });
    }

    renderAssessmentSections() {
        const container = document.getElementById('assessmentSections');
        container.innerHTML = '';

        this.data.categories.forEach(category => {
            const section = document.createElement('section');
            section.className = 'content-section assessment-section';
            section.id = `${category.id}-section`;

            const completion = this.calculateCategoryCompletion(category);

            section.innerHTML = `
                <div class="assessment-header">
                    <div class="assessment-info">
                        <h2>${category.name}</h2>
                        <p class="assessment-description">${category.description}</p>
                        <span class="priority-chip ${category.priority.toLowerCase()}">${category.priority} Priority</span>
                    </div>
                    <div class="assessment-completion">
                        <div class="completion-percentage-large">${completion}%</div>
                        <div class="completion-label-large">Complete</div>
                    </div>
                </div>
                <div class="requirements-list" data-category="${category.id}">
                    ${this.renderRequirements(category)}
                </div>
            `;

            container.appendChild(section);
        });

        // Set up requirement interactions
        this.setupRequirementInteractions();
    }

    renderRequirements(category) {
        return category.requirements.map(req => {
            const statusClass = req.compliant ? 'compliant' : 'non-compliant';
            const statusText = req.compliant ? 'Compliant' : 'Non-Compliant';

            return `
                <div class="requirement-card ${statusClass}" data-requirement="${req.id}">
                    <div class="requirement-header-card">
                        <button class="toggle-chip ${req.compliant ? 'active' : ''}" 
                                data-category="${category.id}" 
                                data-requirement="${req.id}"
                                aria-label="Toggle compliance for ${req.text}">
                        </button>
                        <div class="requirement-text-card">${req.text}</div>
                        <span class="status-chip ${statusClass.replace('-', '-')}">${statusText}</span>
                    </div>
                    <div class="requirement-notes">
                        <textarea class="notes-textarea" 
                                  data-category="${category.id}" 
                                  data-requirement="${req.id}"
                                  placeholder="Add notes or comments..."
                                  rows="2">${req.notes}</textarea>
                    </div>
                    ${!req.compliant && req.recommendation ? `
                        <div class="recommendation-card">
                            <div class="recommendation-title">
                                <i class="ri-lightbulb-line"></i>
                                Recommendation
                            </div>
                            <div class="recommendation-text">${req.recommendation}</div>
                        </div>
                    ` : ''}
                </div>
            `;
        }).join('');
    }

    setupRequirementInteractions() {
        // Toggle chip interactions
        document.querySelectorAll('.toggle-chip').forEach(toggle => {
            toggle.addEventListener('click', (e) => {
                this.handleRequirementToggle(e.target);
            });
        });

        // Notes interactions
        document.querySelectorAll('.notes-textarea').forEach(textarea => {
            textarea.addEventListener('input', (e) => {
                this.handleNotesChange(e.target);
            });
        });
    }

    handleRequirementToggle(toggle) {
        const categoryId = toggle.dataset.category;
        const requirementId = toggle.dataset.requirement;
        const isActive = toggle.classList.contains('active');
        
        // Update data
        const category = this.data.categories.find(c => c.id === categoryId);
        const requirement = category.requirements.find(r => r.id === requirementId);
        requirement.compliant = !isActive;

        // Update UI with animation
        toggle.classList.toggle('active');
        
        const card = toggle.closest('.requirement-card');
        const statusChip = card.querySelector('.status-chip');
        
        // Animate the toggle and update status
        setTimeout(() => {
            if (requirement.compliant) {
                card.classList.remove('non-compliant');
                card.classList.add('compliant');
                statusChip.classList.remove('non-compliant');
                statusChip.classList.add('compliant');
                statusChip.textContent = 'Compliant';
                
                // Remove recommendation if it exists
                const recommendation = card.querySelector('.recommendation-card');
                if (recommendation) {
                    recommendation.style.opacity = '0';
                    recommendation.style.transform = 'translateY(-10px)';
                    setTimeout(() => recommendation.remove(), 200);
                }
            } else {
                card.classList.remove('compliant');
                card.classList.add('non-compliant');
                statusChip.classList.remove('compliant');
                statusChip.classList.add('non-compliant');
                statusChip.textContent = 'Non-Compliant';
                
                // Add recommendation if it exists
                if (requirement.recommendation) {
                    const recommendationHtml = `
                        <div class="recommendation-card" style="opacity: 0; transform: translateY(-10px);">
                            <div class="recommendation-title">
                                <i class="ri-lightbulb-line"></i>
                                Recommendation
                            </div>
                            <div class="recommendation-text">${requirement.recommendation}</div>
                        </div>
                    `;
                    card.insertAdjacentHTML('beforeend', recommendationHtml);
                    
                    const newRecommendation = card.querySelector('.recommendation-card');
                    setTimeout(() => {
                        newRecommendation.style.opacity = '1';
                        newRecommendation.style.transform = 'translateY(0)';
                    }, 50);
                }
            }
        }, 100);

        // Update metrics and progress
        this.updateMetrics();
        this.updateProgressRings();
        this.renderCategoryCards();
        
        // Show toast notification
        const action = requirement.compliant ? 'marked as compliant' : 'marked as non-compliant';
        this.showToast(`Requirement ${action}`, 'success');
    }

    handleNotesChange(textarea) {
        const categoryId = textarea.dataset.category;
        const requirementId = textarea.dataset.requirement;
        const notes = textarea.value;

        // Update data
        const category = this.data.categories.find(c => c.id === categoryId);
        const requirement = category.requirements.find(r => r.id === requirementId);
        requirement.notes = notes;
    }

    calculateCategoryCompletion(category) {
        const total = category.requirements.length;
        const completed = category.requirements.filter(req => req.compliant).length;
        return Math.round((completed / total) * 100);
    }

    updateMetrics() {
        const totalRequirements = this.data.categories.reduce((sum, cat) => sum + cat.requirements.length, 0);
        const completedRequirements = this.data.categories.reduce((sum, cat) => 
            sum + cat.requirements.filter(req => req.compliant).length, 0);
        const overallCompliance = Math.round((completedRequirements / totalRequirements) * 100);
        
        const criticalIssues = this.data.categories
            .filter(cat => cat.priority === 'Critical')
            .reduce((sum, cat) => sum + cat.requirements.filter(req => !req.compliant).length, 0);

        const completedCategories = this.data.categories
            .filter(cat => this.calculateCategoryCompletion(cat) === 100).length;

        // Update dashboard with animations
        this.animateValue('overallCompliance', overallCompliance, '%');
        this.animateValue('criticalIssues', criticalIssues);
        this.animateValue('completedCategories', `${completedCategories}/6`);
        this.animateValue('totalRequirements', totalRequirements);

        // Update progress ring
        this.updateProgressRing('overallProgressCircle', overallCompliance);
    }

    animateValue(elementId, endValue, suffix = '') {
        const element = document.getElementById(elementId);
        if (!element) return;

        const currentValue = element.textContent.replace(/[^0-9]/g, '');
        const start = parseInt(currentValue) || 0;
        const end = typeof endValue === 'string' ? parseInt(endValue.split('/')[0]) : endValue;
        const duration = 800;
        const startTime = performance.now();

        const animate = (currentTime) => {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const easeOutQuart = 1 - Math.pow(1 - progress, 4);
            
            const current = Math.round(start + (end - start) * easeOutQuart);
            element.textContent = typeof endValue === 'string' ? endValue : current + suffix;

            if (progress < 1) {
                requestAnimationFrame(animate);
            }
        };

        requestAnimationFrame(animate);
    }

    updateProgressRing(elementId, percentage) {
        const circle = document.getElementById(elementId);
        if (!circle) return;

        const circumference = 2 * Math.PI * 25; // radius = 25
        const offset = circumference - (percentage / 100) * circumference;
        
        circle.style.strokeDashoffset = offset;
    }

    updateProgressRings() {
        this.updateProgressRing('overallProgressCircle', this.getOverallCompliance());
    }

    getOverallCompliance() {
        const totalRequirements = this.data.categories.reduce((sum, cat) => sum + cat.requirements.length, 0);
        const completedRequirements = this.data.categories.reduce((sum, cat) => 
            sum + cat.requirements.filter(req => req.compliant).length, 0);
        return Math.round((completedRequirements / totalRequirements) * 100);
    }

    animateMetricCards() {
        const cards = document.querySelectorAll('.metric-card');
        cards.forEach((card, index) => {
            card.style.opacity = '0';
            card.style.transform = 'translateY(20px)';
            
            setTimeout(() => {
                card.style.transition = 'all 0.5s cubic-bezier(0.25, 1, 0.5, 1)';
                card.style.opacity = '1';
                card.style.transform = 'translateY(0)';
            }, index * 100);
        });
    }

    filterRequirements() {
        if (!this.searchQuery) {
            // Show all requirements
            document.querySelectorAll('.requirement-card').forEach(card => {
                card.style.display = 'block';
            });
            return;
        }

        document.querySelectorAll('.requirement-card').forEach(card => {
            const text = card.querySelector('.requirement-text-card').textContent.toLowerCase();
            const notes = card.querySelector('.notes-textarea').value.toLowerCase();
            const recommendation = card.querySelector('.recommendation-text');
            const recommendationText = recommendation ? recommendation.textContent.toLowerCase() : '';

            const matches = text.includes(this.searchQuery) || 
                          notes.includes(this.searchQuery) || 
                          recommendationText.includes(this.searchQuery);

            card.style.display = matches ? 'block' : 'none';
        });
    }

    saveAssessment() {
        // Simulate saving with animation
        this.showToast('Assessment saved successfully!', 'success');
    }

    shareAssessment() {
        if (navigator.share) {
            navigator.share({
                title: 'Madrasati Humanization Assessment',
                text: 'Check out this compliance assessment',
                url: window.location.href
            });
        } else {
            // Fallback - copy to clipboard
            navigator.clipboard.writeText(window.location.href).then(() => {
                this.showToast('Assessment link copied to clipboard!', 'success');
            });
        }
    }

    // New JSON export functionality
    exportJSON() {
        const exportData = {
            metadata: {
                assessmentId: 'MRS-2025-001',
                assessmentDate: new Date().toISOString().split('T')[0],
                exportTimestamp: new Date().toISOString(),
                platform: 'Madrasati Platform',
                version: '1.0.0'
            },
            summary: {
                overallCompliance: this.getOverallCompliance(),
                totalRequirements: this.data.categories.reduce((sum, cat) => sum + cat.requirements.length, 0),
                completedRequirements: this.data.categories.reduce((sum, cat) => 
                    sum + cat.requirements.filter(req => req.compliant).length, 0),
                criticalIssues: this.data.categories
                    .filter(cat => cat.priority === 'Critical')
                    .reduce((sum, cat) => sum + cat.requirements.filter(req => !req.compliant).length, 0),
                completedCategories: this.data.categories
                    .filter(cat => this.calculateCategoryCompletion(cat) === 100).length
            },
            categories: this.data.categories.map(category => ({
                id: category.id,
                name: category.name,
                priority: category.priority,
                description: category.description,
                completion: this.calculateCategoryCompletion(category),
                requirements: category.requirements.map(req => ({
                    id: req.id,
                    text: req.text,
                    compliant: req.compliant,
                    notes: req.notes,
                    recommendation: req.recommendation
                }))
            }))
        };

        // Create and download JSON file
        const jsonString = JSON.stringify(exportData, null, 2);
        const blob = new Blob([jsonString], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        
        const link = document.createElement('a');
        link.href = url;
        link.download = `madrasati-assessment-${new Date().toISOString().split('T')[0]}.json`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);

        this.showToast('Assessment data exported as JSON!', 'success');
    }

    generateReport() {
        const reportContent = this.createReportContent();
        document.getElementById('reportContent').innerHTML = reportContent;
        document.getElementById('reportModal').classList.remove('hidden');
    }

    createReportContent() {
        const totalRequirements = this.data.categories.reduce((sum, cat) => sum + cat.requirements.length, 0);
        const completedRequirements = this.data.categories.reduce((sum, cat) => 
            sum + cat.requirements.filter(req => req.compliant).length, 0);
        const overallCompliance = Math.round((completedRequirements / totalRequirements) * 100);
        
        const criticalIssues = this.data.categories
            .filter(cat => cat.priority === 'Critical')
            .reduce((sum, cat) => sum + cat.requirements.filter(req => !req.compliant).length, 0);

        const highPriorityIssues = this.data.categories
            .filter(cat => cat.priority === 'High')
            .reduce((sum, cat) => sum + cat.requirements.filter(req => !req.compliant).length, 0);

        let report = `
            <div style="text-align: center; margin-bottom: 2rem;">
                <h2 style="color: var(--text-primary); margin-bottom: 1rem;">Madrasati Platform - Humanization Compliance Assessment</h2>
                <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1rem; margin: 2rem 0;">
                    <div style="background: var(--bg-secondary); padding: 1rem; border-radius: 8px; text-align: center;">
                        <div style="font-size: 2rem; font-weight: bold; color: var(--text-primary);">${overallCompliance}%</div>
                        <div style="color: var(--text-secondary);">Overall Compliance</div>
                    </div>
                    <div style="background: var(--bg-secondary); padding: 1rem; border-radius: 8px; text-align: center;">
                        <div style="font-size: 2rem; font-weight: bold; color: #ef4444;">${criticalIssues}</div>
                        <div style="color: var(--text-secondary);">Critical Issues</div>
                    </div>
                    <div style="background: var(--bg-secondary); padding: 1rem; border-radius: 8px; text-align: center;">
                        <div style="font-size: 2rem; font-weight: bold; color: #f59e0b;">${highPriorityIssues}</div>
                        <div style="color: var(--text-secondary);">High Priority Issues</div>
                    </div>
                    <div style="background: var(--bg-secondary); padding: 1rem; border-radius: 8px; text-align: center;">
                        <div style="font-size: 2rem; font-weight: bold; color: var(--text-primary);">${completedRequirements}/${totalRequirements}</div>
                        <div style="color: var(--text-secondary);">Requirements Met</div>
                    </div>
                </div>
            </div>
        `;

        this.data.categories.forEach(category => {
            const completion = this.calculateCategoryCompletion(category);
            const nonCompliantReqs = category.requirements.filter(req => !req.compliant);
            const compliantReqs = category.requirements.filter(req => req.compliant);
            
            report += `
                <div style="margin-bottom: 2rem; padding: 1.5rem; background: var(--bg-secondary); border-radius: 12px;">
                    <h3 style="color: var(--text-primary); margin-bottom: 1rem;">${category.name} - ${completion}% Complete</h3>
                    <p style="color: var(--text-secondary); margin-bottom: 1rem;"><strong>Priority:</strong> ${category.priority}</p>
                    <p style="color: var(--text-secondary); margin-bottom: 1rem;">${category.description}</p>
                    
                    ${compliantReqs.length > 0 ? `
                        <div style="margin: 1rem 0;">
                            <h4 style="color: #10b981; margin-bottom: 0.5rem;">✅ Compliant Requirements (${compliantReqs.length}):</h4>
                            ${compliantReqs.map(req => `
                                <div style="margin: 0.5rem 0; padding: 0.5rem; background: rgba(16, 185, 129, 0.1); border-radius: 6px;">
                                    <span style="color: var(--text-primary);">✅ ${req.text}</span>
                                    ${req.notes ? `<div style="color: var(--text-secondary); font-size: 0.875rem; margin-top: 0.25rem;">Note: ${req.notes}</div>` : ''}
                                </div>
                            `).join('')}
                        </div>
                    ` : ''}
                    
                    ${nonCompliantReqs.length > 0 ? `
                        <div style="margin: 1rem 0;">
                            <h4 style="color: #ef4444; margin-bottom: 0.5rem;">❌ Non-Compliant Requirements (${nonCompliantReqs.length}):</h4>
                            ${nonCompliantReqs.map(req => `
                                <div style="margin: 0.5rem 0; padding: 0.5rem; background: rgba(239, 68, 68, 0.1); border-radius: 6px;">
                                    <span style="color: var(--text-primary);">❌ ${req.text}</span>
                                    ${req.notes ? `<div style="color: var(--text-secondary); font-size: 0.875rem; margin-top: 0.25rem;">Note: ${req.notes}</div>` : ''}
                                    ${req.recommendation ? `
                                        <div style="margin-top: 0.5rem; padding: 0.5rem; background: rgba(245, 158, 11, 0.1); border-radius: 4px; border-left: 3px solid #f59e0b;">
                                            <strong style="color: #f59e0b;">💡 Recommendation:</strong> <span style="color: var(--text-primary);">${req.recommendation}</span>
                                        </div>
                                    ` : ''}
                                </div>
                            `).join('')}
                        </div>
                    ` : '<p style="color: #10b981;">🎉 All requirements in this category are compliant!</p>'}
                </div>
            `;
        });

        return report;
    }

    printReport() {
        window.print();
    }

    downloadReport() {
        this.showToast('PDF download functionality would be implemented with a PDF generation library in production.', 'info');
    }

    closeModal() {
        document.getElementById('reportModal').classList.add('hidden');
    }

    showToast(message, type = 'success') {
        const container = document.getElementById('toastContainer');
        const toast = document.createElement('div');
        toast.className = `toast ${type}`;
        
        const iconMap = {
            success: 'ri-check-line',
            error: 'ri-error-warning-line',
            warning: 'ri-alert-line',
            info: 'ri-information-line'
        };
        
        toast.innerHTML = `
            <i class="toast-icon ${iconMap[type]}"></i>
            <span class="toast-message">${message}</span>
        `;
        
        container.appendChild(toast);
        
        // Trigger animation
        requestAnimationFrame(() => {
            toast.classList.add('show');
        });
        
        // Auto remove after 4 seconds
        setTimeout(() => {
            toast.classList.remove('show');
            setTimeout(() => {
                if (container.contains(toast)) {
                    container.removeChild(toast);
                }
            }, 300);
        }, 4000);
    }
}

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new ModernMadrasatiApp();
});

// Service worker registration for PWA capabilities (optional)
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js').catch(() => {
            // Service worker registration failed - ignore in development
        });
    });
}