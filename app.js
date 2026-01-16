document.addEventListener('DOMContentLoaded', function() {
    const mobileMenu = document.getElementById('mobile-menu');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');
    const searchTabs = document.querySelectorAll('.search-tab');
    const dateInputs = document.querySelectorAll('.date-input');
    const bookButtons = document.querySelectorAll('.book-btn');
    const searchForm = document.querySelector('.search-form');
    const datepickerModal = document.getElementById('datepicker-modal');
    const bookingModal = document.getElementById('booking-modal');
    const closeDatepicker = document.querySelector('.close-datepicker');
    const cancelDate = document.querySelector('.cancel-date');
    const applyDate = document.querySelector('.apply-date');
    const closeBooking = document.querySelector('.close-booking');
    const cancelBooking = document.querySelector('.cancel-booking');
    const confirmBooking = document.querySelector('.confirm-booking');
    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');
    const dots = document.querySelectorAll('.dot');
    const testimonialCards = document.querySelectorAll('.testimonial-card');
    const newsletterForm = document.querySelector('.newsletter-form');
    const calendarDays = document.querySelector('.calendar-days');
    const currentMonth = document.querySelector('.current-month');
    const prevMonthBtn = document.querySelector('.prev-month');
    const nextMonthBtn = document.querySelector('.next-month');
    
    let activeDateInput = null;
    let currentSlide = 0;
    let slideInterval;
    let currentDate = new Date();
    let selectedDate = null;

    mobileMenu.addEventListener('click', function() {
        this.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            if (window.innerWidth <= 768) {
                mobileMenu.classList.remove('active');
                navMenu.classList.remove('active');
            }
            
            navLinks.forEach(l => l.classList.remove('active'));
            this.classList.add('active');
            
            if (this.getAttribute('href').startsWith('#')) {
                e.preventDefault();
                const targetId = this.getAttribute('href');
                const targetSection = document.querySelector(targetId);
                if (targetSection) {
                    window.scrollTo({
                        top: targetSection.offsetTop - 80,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });

    searchTabs.forEach(tab => {
        tab.addEventListener('click', function() {
            searchTabs.forEach(t => t.classList.remove('active'));
            this.classList.add('active');
        });
    });

    dateInputs.forEach(input => {
        input.addEventListener('focus', function() {
            activeDateInput = this;
            updateCalendar();
            datepickerModal.classList.add('active');
        });
    });

    function updateCalendar() {
        const year = currentDate.getFullYear();
        const month = currentDate.getMonth();
        const firstDay = new Date(year, month, 1);
        const lastDay = new Date(year, month + 1, 0);
        const daysInMonth = lastDay.getDate();
        const startingDay = firstDay.getDay();
        
        currentMonth.textContent = `${getMonthName(month)} ${year}`;
        
        calendarDays.innerHTML = '';
        
        for (let i = 0; i < startingDay; i++) {
            const emptyDay = document.createElement('div');
            emptyDay.classList.add('calendar-day', 'disabled');
            calendarDays.appendChild(emptyDay);
        }
        
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        
        for (let day = 1; day <= daysInMonth; day++) {
            const date = new Date(year, month, day);
            const dayElement = document.createElement('div');
            dayElement.classList.add('calendar-day');
            dayElement.textContent = day;
            
            if (date < today) {
                dayElement.classList.add('disabled');
            }
            
            if (selectedDate && 
                date.getDate() === selectedDate.getDate() &&
                date.getMonth() === selectedDate.getMonth() &&
                date.getFullYear() === selectedDate.getFullYear()) {
                dayElement.classList.add('selected');
            }
            
            dayElement.addEventListener('click', function() {
                if (!this.classList.contains('disabled')) {
                    document.querySelectorAll('.calendar-day').forEach(d => {
                        d.classList.remove('selected');
                    });
                    this.classList.add('selected');
                    selectedDate = new Date(year, month, day);
                }
            });
            
            calendarDays.appendChild(dayElement);
        }
    }

    function getMonthName(monthIndex) {
        const months = ['January', 'February', 'March', 'April', 'May', 'June', 
                       'July', 'August', 'September', 'October', 'November', 'December'];
        return months[monthIndex];
    }

    prevMonthBtn.addEventListener('click', function() {
        currentDate.setMonth(currentDate.getMonth() - 1);
        updateCalendar();
    });

    nextMonthBtn.addEventListener('click', function() {
        currentDate.setMonth(currentDate.getMonth() + 1);
        updateCalendar();
    });

    closeDatepicker.addEventListener('click', closeDatepickerModal);
    cancelDate.addEventListener('click', closeDatepickerModal);

    applyDate.addEventListener('click', function() {
        if (selectedDate && activeDateInput) {
            const formattedDate = `${selectedDate.getMonth() + 1}/${selectedDate.getDate()}/${selectedDate.getFullYear()}`;
            activeDateInput.value = formattedDate;
        }
        closeDatepickerModal();
    });

    function closeDatepickerModal() {
        datepickerModal.classList.remove('active');
        activeDateInput = null;
        selectedDate = null;
        currentDate = new Date();
    }

    bookButtons.forEach(button => {
        button.addEventListener('click', function() {
            const carCard = this.closest('.car-card');
            const carName = carCard.querySelector('h3').textContent;
            const carPrice = carCard.querySelector('.price').textContent;
            
            const bookingBody = document.querySelector('.booking-body');
            bookingBody.innerHTML = `
                <div class="booking-details">
                    <h4>Booking Details</h4>
                    <div class="booking-car-info">
                        <p><strong>Car:</strong> ${carName}</p>
                        <p><strong>Price:</strong> $${carPrice} per day</p>
                    </div>
                    <div class="booking-form">
                        <div class="form-group">
                            <label for="booking-name">Full Name</label>
                            <input type="text" id="booking-name" placeholder="Enter your full name">
                        </div>
                        <div class="form-group">
                            <label for="booking-email">Email Address</label>
                            <input type="email" id="booking-email" placeholder="Enter your email">
                        </div>
                        <div class="form-group">
                            <label for="booking-phone">Phone Number</label>
                            <input type="tel" id="booking-phone" placeholder="Enter your phone number">
                        </div>
                        <div class="form-group">
                            <label for="booking-days">Rental Days</label>
                            <select id="booking-days">
                                <option value="1">1 Day</option>
                                <option value="2">2 Days</option>
                                <option value="3">3 Days</option>
                                <option value="5">5 Days</option>
                                <option value="7">7 Days</option>
                                <option value="10">10 Days</option>
                                <option value="14">14 Days</option>
                            </select>
                        </div>
                    </div>
                </div>
            `;
            
            bookingModal.classList.add('active');
        });
    });

    closeBooking.addEventListener('click', closeBookingModal);
    cancelBooking.addEventListener('click', closeBookingModal);

    confirmBooking.addEventListener('click', function() {
        const name = document.getElementById('booking-name').value;
        const email = document.getElementById('booking-email').value;
        const phone = document.getElementById('booking-phone').value;
        const days = document.getElementById('booking-days').value;
        
        if (!name || !email || !phone) {
            alert('Please fill in all required fields.');
            return;
        }
        
        if (!validateEmail(email)) {
            alert('Please enter a valid email address.');
            return;
        }
        
        if (!validatePhone(phone)) {
            alert('Please enter a valid phone number.');
            return;
        }
        
        alert(`Thank you ${name}! Your booking has been confirmed. We will contact you at ${phone} and ${email} shortly.`);
        closeBookingModal();
    });

    function closeBookingModal() {
        bookingModal.classList.remove('active');
    }

    function validateEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    }

    function validatePhone(phone) {
        const re = /^[\+]?[1-9][\d]{0,15}$/;
        return re.test(phone.replace(/[\s\-\(\)]/g, ''));
    }

    searchForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const location = document.getElementById('location').value;
        const pickupDate = document.getElementById('pickup-date').value;
        const returnDate = document.getElementById('return-date').value;
        const carType = document.getElementById('car-type').value;
        
        if (!location) {
            alert('Please enter a pickup location.');
            return;
        }
        
        if (!pickupDate || !returnDate) {
            alert('Please select both pickup and return dates.');
            return;
        }
        
        const activeTab = document.querySelector('.search-tab.active').getAttribute('data-tab');
        alert(`Searching for ${carType || 'all'} cars in ${location} for ${activeTab} rental from ${pickupDate} to ${returnDate}`);
    });

    function showSlide(n) {
        testimonialCards.forEach(card => card.classList.remove('active'));
        dots.forEach(dot => dot.classList.remove('active'));
        
        if (n >= testimonialCards.length) currentSlide = 0;
        if (n < 0) currentSlide = testimonialCards.length - 1;
        
        testimonialCards[currentSlide].classList.add('active');
        dots[currentSlide].classList.add('active');
    }

    function nextSlide() {
        currentSlide++;
        showSlide(currentSlide);
    }

    function prevSlide() {
        currentSlide--;
        showSlide(currentSlide);
    }

    prevBtn.addEventListener('click', prevSlide);
    nextBtn.addEventListener('click', nextSlide);

    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            currentSlide = index;
            showSlide(currentSlide);
            resetInterval();
        });
    });

    function startInterval() {
        slideInterval = setInterval(nextSlide, 5000);
    }

    function resetInterval() {
        clearInterval(slideInterval);
        startInterval();
    }

    startInterval();

    testimonialCards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            clearInterval(slideInterval);
        });
        
        card.addEventListener('mouseleave', () => {
            startInterval();
        });
    });

    newsletterForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const emailInput = this.querySelector('input[type="email"]');
        const email = emailInput.value;
        
        if (!validateEmail(email)) {
            alert('Please enter a valid email address.');
            return;
        }
        
        emailInput.value = '';
        alert('Thank you for subscribing to our newsletter!');
    });

    window.addEventListener('scroll', function() {
        const header = document.querySelector('.main-header');
        if (window.scrollY > 100) {
            header.style.padding = '10px 0';
            header.style.boxShadow = '0 5px 20px rgba(0, 0, 0, 0.1)';
        } else {
            header.style.padding = '15px 0';
            header.style.boxShadow = 'none';
        }
    });

    const carCards = document.querySelectorAll('.car-card');
    carCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });

    const buttons = document.querySelectorAll('button, .btn-primary, .btn-secondary');
    buttons.forEach(button => {
        button.addEventListener('mousedown', function() {
            this.style.transform = 'scale(0.98)';
        });
        
        button.addEventListener('mouseup', function() {
            this.style.transform = 'scale(1.03)';
        });
        
        button.addEventListener('mouseleave', function() {
            this.style.transform = '';
        });
    });

    const socialLinks = document.querySelectorAll('.social-links a');
    socialLinks.forEach(link => {
        link.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px)';
        });
        
        link.addEventListener('mouseleave', function() {
            this.style.transform = '';
        });
    });

    updateCalendar();
});