// CRUD Operations for Portfolio Items

// LocalStorage Keys
const STORAGE_KEYS = {
    PROJECTS: 'portfolio_projects',
    WORK: 'portfolio_work'
};

// Default Data
const DEFAULT_PROJECTS = [
    {
        id: 1,
        title: 'Project One',
        description: 'Description of your project and the impact it made.',
        tech: ['React', 'Node.js', 'MongoDB'],
        link: '#',
        tags: []
    },
    {
        id: 2,
        title: 'Project Two',
        description: 'Description of your project and the impact it made.',
        tech: ['Vue.js', 'Python', 'PostgreSQL'],
        link: '#',
        tags: []
    },
    {
        id: 3,
        title: 'Project Three',
        description: 'Description of your project and the impact it made.',
        tech: ['Next.js', 'TypeScript', 'Firebase'],
        link: '#',
        tags: []
    }
];

const DEFAULT_WORK = [
    {
        id: 1,
        title: 'Project Alpha',
        description: 'An innovative solution that combines cutting-edge technology with user-centered design to solve real-world problems.',
        tags: ['Development', 'Design'],
        icon: 'fas fa-code'
    },
    {
        id: 2,
        title: 'Creative Initiative',
        description: 'Exploring new ideas and pushing creative boundaries while maintaining focus on quality and impact.',
        tags: ['Innovation', 'Strategy'],
        icon: 'fas fa-lightbulb'
    },
    {
        id: 3,
        title: 'Growth Project',
        description: 'Building scalable solutions that adapt and grow with changing needs and market demands.',
        tags: ['Growth', 'Scaling'],
        icon: 'fas fa-rocket'
    }
];

// Utility Functions
function getData(key) {
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : [];
}

function saveData(key, data) {
    localStorage.setItem(key, JSON.stringify(data));
}

function generateId() {
    return Date.now() + Math.random();
}

// Initialize Data
function initializeData() {
    if (getData(STORAGE_KEYS.PROJECTS).length === 0) {
        saveData(STORAGE_KEYS.PROJECTS, DEFAULT_PROJECTS);
    }
    if (getData(STORAGE_KEYS.WORK).length === 0) {
        saveData(STORAGE_KEYS.WORK, DEFAULT_WORK);
    }
}

// Projects CRUD
const ProjectsCRUD = {
    getAll() {
        return getData(STORAGE_KEYS.PROJECTS);
    },
    
    getById(id) {
        const projects = this.getAll();
        return projects.find(p => p.id == id);
    },
    
    create(project) {
        const projects = this.getAll();
        const newProject = {
            ...project,
            id: generateId(),
            tech: project.tech ? project.tech.split(',').map(t => t.trim()) : []
        };
        projects.push(newProject);
        saveData(STORAGE_KEYS.PROJECTS, projects);
        return newProject;
    },
    
    update(id, updatedProject) {
        const projects = this.getAll();
        const index = projects.findIndex(p => p.id == id);
        if (index !== -1) {
            projects[index] = {
                ...updatedProject,
                id: id,
                tech: updatedProject.tech ? updatedProject.tech.split(',').map(t => t.trim()) : []
            };
            saveData(STORAGE_KEYS.PROJECTS, projects);
            return projects[index];
        }
        return null;
    },
    
    delete(id) {
        const projects = this.getAll();
        const filtered = projects.filter(p => p.id != id);
        saveData(STORAGE_KEYS.PROJECTS, filtered);
        return filtered.length < projects.length;
    }
};

// Work CRUD
const WorkCRUD = {
    getAll() {
        return getData(STORAGE_KEYS.WORK);
    },
    
    getById(id) {
        const work = this.getAll();
        return work.find(w => w.id == id);
    },
    
    create(workItem) {
        const work = this.getAll();
        const newWork = {
            ...workItem,
            id: generateId(),
            tags: workItem.tags ? workItem.tags.split(',').map(t => t.trim()) : []
        };
        work.push(newWork);
        saveData(STORAGE_KEYS.WORK, work);
        return newWork;
    },
    
    update(id, updatedWork) {
        const work = this.getAll();
        const index = work.findIndex(w => w.id == id);
        if (index !== -1) {
            work[index] = {
                ...updatedWork,
                id: id,
                tags: updatedWork.tags ? updatedWork.tags.split(',').map(t => t.trim()) : []
            };
            saveData(STORAGE_KEYS.WORK, work);
            return work[index];
        }
        return null;
    },
    
    delete(id) {
        const work = this.getAll();
        const filtered = work.filter(w => w.id != id);
        saveData(STORAGE_KEYS.WORK, filtered);
        return filtered.length < work.length;
    }
};

// Render Functions
function renderProjects() {
    const projects = ProjectsCRUD.getAll();
    const grid = document.getElementById('projectsGrid');
    
    if (projects.length === 0) {
        grid.innerHTML = `
            <div class="empty-state" style="grid-column: 1 / -1;">
                <i class="fas fa-folder-open"></i>
                <p>No projects yet. Click "Add Project" in the Admin Panel to get started!</p>
            </div>
        `;
        return;
    }
    
    grid.innerHTML = projects.map(project => `
        <div class="project-card">
            <div class="project-image">
                <div class="project-overlay">
                    <a href="${project.link || '#'}" target="_blank" class="project-link">
                        <i class="fas fa-external-link-alt"></i>
                    </a>
                </div>
            </div>
            <div class="project-info">
                <h3>${project.title}</h3>
                <p>${project.description}</p>
                <div class="project-tech">
                    ${project.tech.map(tech => `<span>${tech}</span>`).join('')}
                </div>
            </div>
        </div>
    `).join('');
    
    // Re-observe elements for animations
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.1 });
    
    document.querySelectorAll('.project-card').forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(card);
    });
}

function renderWork() {
    const work = WorkCRUD.getAll();
    const grid = document.getElementById('workGrid');
    
    if (work.length === 0) {
        grid.innerHTML = `
            <div class="empty-state" style="grid-column: 1 / -1;">
                <i class="fas fa-briefcase"></i>
                <p>No work items yet. Click "Add Work Item" in the Admin Panel to get started!</p>
            </div>
        `;
        return;
    }
    
    grid.innerHTML = work.map(item => `
        <div class="work-card" role="button" tabindex="0" aria-label="Open plans page">
            <div class="work-icon">
                <i class="${item.icon || 'fas fa-code'}"></i>
            </div>
            <h3>${item.title}</h3>
            <p>${item.description}</p>
            <div class="work-tags">
                ${item.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}
            </div>
        </div>
    `).join('');
    
    // Click-through to plans page
    document.querySelectorAll('.work-card').forEach(card => {
        card.addEventListener('click', () => window.location.href = 'plans.html');
        card.addEventListener('keypress', (e) => {
            if (e.key === 'Enter' || e.key === ' ') window.location.href = 'plans.html';
        });
    });
    
    // Re-observe elements for animations
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.1 });
    
    document.querySelectorAll('.work-card').forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(card);
    });
}

function renderAdminProjects() {
    const projects = ProjectsCRUD.getAll();
    const list = document.getElementById('projectsList');
    
    if (projects.length === 0) {
        list.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-folder-open"></i>
                <p>No projects yet. Add your first project!</p>
            </div>
        `;
        return;
    }
    
    list.innerHTML = projects.map(project => `
        <div class="admin-item">
            <div class="admin-item-info">
                <h4>${project.title}</h4>
                <p>${project.description.substring(0, 100)}${project.description.length > 100 ? '...' : ''}</p>
            </div>
            <div class="admin-item-actions">
                <button class="btn-icon btn-edit" onclick="openEditProject(${project.id})">
                    <i class="fas fa-edit"></i>
                </button>
                <button class="btn-icon btn-delete" onclick="openDeleteConfirm('project', ${project.id})">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        </div>
    `).join('');
}

function renderAdminWork() {
    const work = WorkCRUD.getAll();
    const list = document.getElementById('workList');
    
    if (work.length === 0) {
        list.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-briefcase"></i>
                <p>No work items yet. Add your first work item!</p>
            </div>
        `;
        return;
    }
    
    list.innerHTML = work.map(item => `
        <div class="admin-item">
            <div class="admin-item-info">
                <h4>${item.title}</h4>
                <p>${item.description.substring(0, 100)}${item.description.length > 100 ? '...' : ''}</p>
            </div>
            <div class="admin-item-actions">
                <button class="btn-icon btn-edit" onclick="openEditWork(${item.id})">
                    <i class="fas fa-edit"></i>
                </button>
                <button class="btn-icon btn-delete" onclick="openDeleteConfirm('work', ${item.id})">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        </div>
    `).join('');
}

// Modal Management
let currentDeleteId = null;
let currentDeleteType = null;

function openAdminModal() {
    document.getElementById('adminModal').classList.add('active');
    renderAdminProjects();
    renderAdminWork();
}

function closeAdminModal() {
    document.getElementById('adminModal').classList.remove('active');
}

function openFormModal(type, id = null) {
    const formModal = document.getElementById('formModal');
    const form = document.getElementById('itemForm');
    const title = document.getElementById('formModalTitle');
    const techGroup = document.getElementById('techGroup');
    const linkGroup = document.getElementById('linkGroup');
    const iconGroup = document.getElementById('iconGroup');
    
    form.reset();
    document.getElementById('itemType').value = type;
    document.getElementById('itemId').value = id || '';
    
    if (type === 'project') {
        title.textContent = id ? 'Edit Project' : 'Add Project';
        techGroup.style.display = 'block';
        linkGroup.style.display = 'block';
        iconGroup.style.display = 'none';
        
        if (id) {
            const project = ProjectsCRUD.getById(id);
            if (project) {
                document.getElementById('itemTitle').value = project.title;
                document.getElementById('itemDescription').value = project.description;
                document.getElementById('itemTech').value = project.tech.join(', ');
                document.getElementById('itemLink').value = project.link || '';
            }
        }
    } else if (type === 'work') {
        title.textContent = id ? 'Edit Work Item' : 'Add Work Item';
        techGroup.style.display = 'none';
        linkGroup.style.display = 'none';
        iconGroup.style.display = 'block';
        
        if (id) {
            const work = WorkCRUD.getById(id);
            if (work) {
                document.getElementById('itemTitle').value = work.title;
                document.getElementById('itemDescription').value = work.description;
                document.getElementById('itemTags').value = work.tags.join(', ');
                document.getElementById('itemIcon').value = work.icon || 'fas fa-code';
            }
        }
    }
    
    formModal.classList.add('active');
}

function closeFormModal() {
    document.getElementById('formModal').classList.remove('active');
    document.getElementById('itemForm').reset();
}

function openDeleteConfirm(type, id) {
    currentDeleteType = type;
    currentDeleteId = id;
    document.getElementById('deleteModal').classList.add('active');
}

function closeDeleteModal() {
    document.getElementById('deleteModal').classList.remove('active');
    currentDeleteType = null;
    currentDeleteId = null;
}

// Global functions for onclick handlers
window.openEditProject = function(id) {
    openFormModal('project', id);
};

window.openEditWork = function(id) {
    openFormModal('work', id);
};

window.openDeleteConfirm = function(type, id) {
    openDeleteConfirm(type, id);
};

// Form Submission
document.getElementById('itemForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const type = formData.get('itemType');
    const id = formData.get('itemId');
    
    const data = {
        title: formData.get('title'),
        description: formData.get('description'),
        tags: formData.get('tags') || ''
    };
    
    if (type === 'project') {
        data.tech = formData.get('tech') || '';
        data.link = formData.get('link') || '#';
        
        if (id) {
            ProjectsCRUD.update(parseFloat(id), data);
        } else {
            ProjectsCRUD.create(data);
        }
        renderProjects();
        renderAdminProjects();
    } else if (type === 'work') {
        data.icon = formData.get('icon') || 'fas fa-code';
        
        if (id) {
            WorkCRUD.update(parseFloat(id), data);
        } else {
            WorkCRUD.create(data);
        }
        renderWork();
        renderAdminWork();
    }
    
    closeFormModal();
    showNotification('Item saved successfully!', 'success');
});

// Delete Confirmation
document.getElementById('confirmDeleteBtn').addEventListener('click', function() {
    if (currentDeleteType && currentDeleteId) {
        let success = false;
        
        if (currentDeleteType === 'project') {
            success = ProjectsCRUD.delete(parseFloat(currentDeleteId));
            if (success) {
                renderProjects();
                renderAdminProjects();
            }
        } else if (currentDeleteType === 'work') {
            success = WorkCRUD.delete(parseFloat(currentDeleteId));
            if (success) {
                renderWork();
                renderAdminWork();
            }
        }
        
        if (success) {
            showNotification('Item deleted successfully!', 'success');
        } else {
            showNotification('Error deleting item', 'error');
        }
        
        closeDeleteModal();
    }
});

// Event Listeners
document.getElementById('adminToggle').addEventListener('click', openAdminModal);
document.getElementById('closeAdminModal').addEventListener('click', closeAdminModal);
const addProjectBtn = document.getElementById('addProjectBtn');
if (addProjectBtn) addProjectBtn.addEventListener('click', () => openFormModal('project'));
document.getElementById('addWorkBtn').addEventListener('click', () => openFormModal('work'));
document.getElementById('closeFormModal').addEventListener('click', closeFormModal);
document.getElementById('cancelFormBtn').addEventListener('click', closeFormModal);
document.getElementById('cancelDeleteBtn').addEventListener('click', closeDeleteModal);

// Close modals on outside click
document.getElementById('adminModal').addEventListener('click', function(e) {
    if (e.target === this) {
        closeAdminModal();
    }
});

document.getElementById('formModal').addEventListener('click', function(e) {
    if (e.target === this) {
        closeFormModal();
    }
});

document.getElementById('deleteModal').addEventListener('click', function(e) {
    if (e.target === this) {
        closeDeleteModal();
    }
});

// Tab Switching
document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', function() {
        const tab = this.getAttribute('data-tab');
        
        // Update tab buttons
        document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
        this.classList.add('active');
        
        // Update tab content
        document.querySelectorAll('.admin-tab-content').forEach(c => c.classList.remove('active'));
        document.getElementById(tab + 'Tab').classList.add('active');
    });
});

// Notification System
function showNotification(message, type = 'success') {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${type === 'success' ? 'var(--primary-color)' : 'var(--accent-color)'};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 10px;
        box-shadow: var(--shadow);
        z-index: 10000;
        animation: slideIn 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Add notification animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    initializeData();
    if (document.getElementById('projectsGrid')) renderProjects();
    renderWork();
});

