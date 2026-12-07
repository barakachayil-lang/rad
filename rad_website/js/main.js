document.addEventListener("DOMContentLoaded", function() {
    
    // 1. Inject Navbar
    const headerHTML = `
    <header id="navbar">
        <div class="container header-content">
            <div class="logo-group">
                <a href="index.html"><img src="images/logo/logo rad.jpeg" alt="RAD Logo"></a>
            </div>
            <nav>
                <ul>
                    <li><a href="index.html">Home</a></li>
                    <li><a href="about.html">About Us</a></li>
                    <li class="dropdown">
                        <a href="#" class="dropbtn">Our Departments</a>
                        <div class="dropdown-content">
                            <a href="school.html">Halama RAD School</a>
                            <a href="economics.html">Economic Empowerment</a>
                            <a href="widows.html">Widows Support</a>
                        </div>
                    </li>
                    <li><a href="contact.html" class="btn">Contact / Donate</a></li>
                </ul>
            </nav>
        </div>
    </header>`;
    document.body.insertAdjacentHTML('afterbegin', headerHTML);

    // 2. Inject Footer
    const footerHTML = `
    <footer>
        <div class="container footer-grid">
            <div class="footer-col">
                <h4>RAD</h4>
                <p>Refugee-led, community-based organization promoting dignity, inclusion, and self-reliance.</p>
                <p style="color: #f39c12; font-weight: bold; margin-top: 15px;"><em>"From Refuge to Radiance"</em></p>
            </div>
            <div class="footer-col">
                <h4>Quick Links</h4>
                <ul>
                    <li><a href="index.html">Home</a></li>
                    <li><a href="about.html">About Us</a></li>
                    <li><a href="school.html">Halama RAD School</a></li>
                    <li><a href="contact.html">Contact & Donate</a></li>
                </ul>
            </div>
            <div class="footer-col">
                <h4>Contact Info</h4>
                <p>${siteData.contact.address}</p>
                <p>${siteData.contact.phone}</p>
                <p>${siteData.contact.email}</p>
                <p>Address: Namasuba near St Appolo</p>
            </div>
        </div>
        <div class="footer-bottom">
            <p>&copy; 2026 Refugee Association for Development. Reg. No. ${siteData.contact.regNo}</p>
        </div>
    </footer>
    <button onclick="topFunction()" id="backToTop">↑</button>`;
    document.body.insertAdjacentHTML('beforeend', footerHTML);

    // 3. Animated Counters for Stats
    const counters = document.querySelectorAll('.stat-item h3');
    const speed = 200; // The lower the slower

    counters.forEach(counter => {
        const target = +counter.getAttribute('data-target');
        const updateCount = () => {
            const current = +counter.innerText;
            const increment = target / speed;

            if (current < target) {
                counter.innerText = Math.ceil(current + increment);
                setTimeout(updateCount, 10);
            } else {
                counter.innerText = target;
            }
        };
        updateCount();
    });

    // 4. Navbar Scroll Effect
    window.onscroll = function() {
        var nav = document.getElementById("navbar");
        var btn = document.getElementById("backToTop");
        if (document.body.scrollTop > 50 || document.documentElement.scrollTop > 50) {
            if(nav) nav.classList.add("scrolled");
            if(btn) btn.style.display = "block";
        } else {
            if(nav) nav.classList.remove("scrolled");
            if(btn) btn.style.display = "none";
        }
    };

    // 5. Scroll Reveal Animation
    const revealElements = document.querySelectorAll('.reveal');
    const revealOnScroll = () => {
        var windowHeight = window.innerHeight;
        var elementVisible = 100;
        revealElements.forEach(el => {
            var elementTop = el.getBoundingClientRect().top;
            if (elementTop < windowHeight - elementVisible) {
                el.classList.add('active');
            }
        });
    };
    window.addEventListener('scroll', revealOnScroll);
    revealOnScroll(); // Trigger once on load
});

function topFunction() {
    document.body.scrollTop = 0;
    document.documentElement.scrollTop = 0;
}