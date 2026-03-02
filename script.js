// script.js - 独特的交互逻辑
document.addEventListener('DOMContentLoaded', () => {
    // ========== 主题切换 ==========
    const themeToggle = document.getElementById('themeToggle');
    const body = document.body;
    
    if (localStorage.getItem('theme') === 'dark') {
        body.classList.add('dark-mode');
    }
    
    themeToggle.addEventListener('click', () => {
        body.classList.toggle('dark-mode');
        localStorage.setItem('theme', body.classList.contains('dark-mode') ? 'dark' : 'light');
    });
    
    // ========== 移动菜单 ==========
    const menuToggle = document.getElementById('menuToggle');
    const mobileMenu = document.getElementById('mobileMenu');
    
    menuToggle.addEventListener('click', () => {
        menuToggle.classList.toggle('active');
        mobileMenu.classList.toggle('active');
        document.body.style.overflow = mobileMenu.classList.contains('active') ? 'hidden' : '';
    });
    
    // 点击链接关闭菜单
    document.querySelectorAll('.mobile-link').forEach(link => {
        link.addEventListener('click', () => {
            menuToggle.classList.remove('active');
            mobileMenu.classList.remove('active');
            document.body.style.overflow = '';
        });
    });
    
    // ========== 导航激活状态 ==========
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-links a');
    
    window.addEventListener('scroll', () => {
        let current = '';
        const scrollY = window.scrollY;
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 100;
            const sectionBottom = sectionTop + section.offsetHeight;
            
            if (scrollY >= sectionTop && scrollY < sectionBottom) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.style.color = '';
            if (link.getAttribute('href') === `#${current}`) {
                link.style.color = 'var(--orange)';
            }
        });
    });
    
    // ========== 圆形进度条动画 ==========
    const circles = document.querySelectorAll('.circle-progress');
    
    const circleObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const circle = entry.target;
                const percent = circle.dataset.percent;
                const radius = 54;
                const circumference = 2 * Math.PI * radius;
                const offset = circumference - (percent / 100) * circumference;
                
                const fillCircle = circle.querySelector('.circle-fill');
                fillCircle.style.strokeDashoffset = offset;
                
                circleObserver.unobserve(circle);
            }
        });
    }, { threshold: 0.5 });
    
    circles.forEach(circle => circleObserver.observe(circle));
    
    // ========== 滚动显示动画 ==========
    const fadeElements = document.querySelectorAll('.service-card, .grid-item, .story-block, .circle-item, .method');
    
    const scrollObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                scrollObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.2 });
    
    fadeElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        scrollObserver.observe(el);
    });
    
    // ========== 表单提交 ==========
    const contactForm = document.getElementById('contactForm');
    
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // 创建自定义提示
        const toast = document.createElement('div');
        toast.style.position = 'fixed';
        toast.style.top = '20px';
        right = '20px';
        toast.style.backgroundColor = 'var(--orange)';
        toast.style.color = 'white';
        toast.style.padding = '1rem 2rem';
        toast.style.fontWeight = '500';
        toast.style.zIndex = '1000';
        toast.style.boxShadow = '0 10px 30px rgba(227, 79, 38, 0.3)';
        toast.style.borderLeft = '4px solid white';
        toast.innerHTML = '✨ message sent — i\'ll reply within 24 hours';
        
        document.body.appendChild(toast);
        
        setTimeout(() => {
            toast.remove();
        }, 4000);
        
        contactForm.reset();
    });
    
    // ========== 平滑滚动 ==========
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
    
    // ========== 随机彩色点缀 ==========
    const cards = document.querySelectorAll('.service-card');
    const colors = ['#e34f26', '#3498db', '#9b59b6', '#2ecc71', '#f1c40f', '#e74c3c'];
    
    cards.forEach((card, index) => {
        card.addEventListener('mouseenter', function() {
            const icon = this.querySelector('.service-icon');
            const color = colors[index % colors.length];
            icon.style.color = color;
        });
        
        card.addEventListener('mouseleave', function() {
            const icon = this.querySelector('.service-icon');
            icon.style.color = ''; // 恢复原色
        });
    });
});