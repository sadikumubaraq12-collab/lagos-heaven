// 1. Header & Navigation
const nav = document.querySelector("nav");

nav.innerHTML = `
  <a href="#hero" id="logo">
    <img src="images/edited.jpg" alt="Crestline Estates" onerror="this.style.display='none'">
    <span>Crestline Estates</span>
  </a>
  <ul id="nav-list">
    <li><a href="#hero">Home</a></li>
    <li><a href="#properties">Properties</a></li>
    <li><a href="#services">Services</a></li>
    <li><a href="#neighborhoods">Neighborhoods</a></li>
    <li><a href="#about">About Us</a></li>
    <li><a href="#contact">Contact</a></li>
  </ul>
  <button type="button" onclick="document.querySelector('#contact').scrollIntoView({ behavior: 'smooth' })">
    Book a Viewing
  </button>
`;

// 2. Hero Section
const hero = document.querySelector("#hero");
hero.innerHTML = `
  <div class="hero-left">
    <h1>Find a Home That Fits How You Live Today and Grow Tomorrow</h1>
    <p>
      Verified residential homes, modern apartments, and high-value plots in prime locations—backed by transparent titles, clear pricing, and dedicated advisors.
    </p>
    <div class="hero-buttons">
      <a href="#properties" class="btn-primary">Explore Properties</a>
      <a href="#contact" class="btn-secondary">Talk to an Advisor</a>
    </div>
  </div>
  <div class="hero-right">
    <img
      id="hero-img"
      src="https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1200&q=80"
      alt="Contemporary two-story home at dusk with warm interior lighting and landscaped lawn"
    >
  </div>
`;

// Property Data for Search & Display
const propertiesData = [
  {
    name: "The Meridian Residence",
    status: "For Sale",
    type: "Detached Duplex",
    location: "Lekki Phase 1",
    priceLabel: "$420,000",
    priceValue: 420000,
    specs: "4 Bedrooms | 4.5 Bathrooms | 2 Parking Spaces | 380 sqm",
    description:
      "Bright contemporary detached home featuring double-volume living spaces, a fitted kitchen, ensuite bedrooms, and a private front courtyard.",
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=80",
    alt: "Modern residential facade with floor-to-ceiling glass windows",
  },
  {
    name: "Harborview Court Apartment",
    status: "For Rent",
    type: "Apartment",
    location: "Victoria Island",
    priceLabel: "$28,000 / year",
    priceValue: 28000,
    specs: "2 Bedrooms | 2 Bathrooms | 1 Parking Space | 145 sqm",
    description:
      "Sleek mid-rise apartment with open-plan dining, generous natural light, 24/7 security, and quick access to business districts and dining spots.",
    image:
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=900&q=80",
    alt: "Stylish modern living room with neutral seating and warm wood accents",
  },
  {
    name: "Cedar Grove Terrace",
    status: "Off-Plan",
    type: "Terraced House",
    location: "Ikeja GRA",
    priceLabel: "$265,000",
    priceValue: 265000,
    specs: "3 Bedrooms | 3.5 Bathrooms | 2 Parking Spaces | 240 sqm",
    description:
      "Thoughtfully planned terrace home inside a quiet gated enclave with flexible milestone payment plans and strong rental appeal.",
    image:
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=900&q=80",
    alt: "Clean, airy minimalist interior living area",
  },
];

// Create Main & Footer Elements Dynamically
const main = document.createElement("main");
main.innerHTML = `
  <!-- 3. Quick Property Search Bar -->
  <section class="container">
    <div class="search-bar-wrapper">
      <h3>Search Available Listings</h3>
      <form class="search-form" id="property-search-form">
        <div class="search-field">
          <label for="search-location">Location / District</label>
          <input type="text" id="search-location" placeholder="e.g. Lekki, Ikeja, VI">
        </div>
        <div class="search-field">
          <label for="search-type">Property Type</label>
          <select id="search-type">
            <option value="">All Types</option>
            <option value="Detached Duplex">Detached Duplex</option>
            <option value="Terraced House">Terraced House</option>
            <option value="Apartment">Apartment</option>
            <option value="Serviced Plot">Serviced Plot</option>
            <option value="Commercial Space">Commercial Space</option>
          </select>
        </div>
        <div class="search-field">
          <label for="search-purpose">Purpose</label>
          <select id="search-purpose">
            <option value="">Any Purpose</option>
            <option value="For Sale">For Sale</option>
            <option value="For Rent">For Rent</option>
            <option value="Off-Plan">Off-Plan</option>
          </select>
        </div>
        <div class="search-field">
          <label for="search-budget">Budget Range</label>
          <select id="search-budget">
            <option value="">Any Budget</option>
            <option value="50000">Up to $50,000</option>
            <option value="300000">Up to $300,000</option>
            <option value="500000">Up to $500,000</option>
          </select>
        </div>
        <button type="submit" class="btn-primary">Search Listings</button>
      </form>
    </div>
  </section>

  <!-- 4. Featured Properties -->
  <section id="properties" class="section">
    <div class="container">
      <div class="section-header">
        <h2>Featured Properties</h2>
        <p>Handpicked homes and investment opportunities selected for build quality, location convenience, and strong long-term value.</p>
      </div>
      <div class="property-grid" id="property-grid"></div>
      <div class="center-btn">
        <button type="button" class="btn-secondary" id="view-all-btn">View All Properties</button>
      </div>
    </div>
  </section>

  <!-- 5. Our Services -->
  <section id="services" class="section section-alt">
    <div class="container">
      <div class="section-header">
        <h2>How We Help You Move Forward</h2>
        <p>Whether you are buying your first home, renting a city apartment, or building a property portfolio, we guide you through every step.</p>
      </div>
      <div class="split-layout">
        <div class="cards-stack">
          <div class="info-card">
            <h3>Property Sales & Acquisitions</h3>
            <p>Find verified homes, apartments, and land with clear documentation, fair market valuation, and smooth negotiation from offer to handover.</p>
          </div>
          <div class="info-card">
            <h3>Rentals & Leasing</h3>
            <p>Move into well-maintained residential or commercial spaces with clear lease terms, responsive support, and zero hidden surprises.</p>
          </div>
          <div class="info-card">
            <h3>Property & Facility Management</h3>
            <p>Protect your investment with tenant screening, rent collection, routine maintenance, and regular condition reporting.</p>
          </div>
          <div class="info-card">
            <h3>Investment & Development Advisory</h3>
            <p>Make data-informed decisions on high-growth corridors, off-plan developments, and rental yield potential.</p>
          </div>
        </div>
        <img
          class="split-image"
          src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=900&q=80"
          alt="Real estate advisor handing over house keys to a client"
        >
      </div>
    </div>
  </section>

  <!-- 6. Why Choose Crestline Estates -->
  <section class="section">
    <div class="container">
      <div class="section-header">
        <h2>Built on Trust, Clarity, and Local Knowledge</h2>
      </div>
      <div class="features-grid">
        <div class="feature-box">
          <h3>Verified Listings Only</h3>
          <p>Every property is physically inspected and checked for documentation before going live.</p>
        </div>
        <div class="feature-box">
          <h3>Transparent Pricing</h3>
          <p>Clear upfront costs with no vague fees or last-minute surprises.</p>
        </div>
        <div class="feature-box">
          <h3>End-to-End Guidance</h3>
          <p>From shortlisting and inspections to legal checks and key handover, you always know what comes next.</p>
        </div>
        <div class="feature-box">
          <h3>Tailored Shortlists</h3>
          <p>We match properties to your budget, commute, space needs, and timeline rather than pushing unsuitable options.</p>
        </div>
      </div>
    </div>
  </section>

  <!-- 7. Popular Neighborhoods -->
  <section id="neighborhoods" class="section section-alt">
    <div class="container">
      <div class="section-header">
        <h2>Explore Key Neighborhoods</h2>
        <p>Compare connectivity, lifestyle amenities, and property demand across top residential and commercial zones.</p>
      </div>
      <div class="split-layout">
        <img
          class="split-image"
          src="https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=900&q=80"
          alt="Aerial view of a residential neighborhood with homes and greenery"
        >
        <div class="neighborhood-list">
          <div class="neighborhood-item">
            <h3>Ikeja & Surrounding Mainland Hubs</h3>
            <p>Strong connectivity, established residential pockets, schools, and everyday convenience for families and commuters.</p>
          </div>
          <div class="neighborhood-item">
            <h3>Victoria Island & Lekki Corridor</h3>
            <p>Prime access to corporate hubs, waterfront dining, lifestyle centers, and high-demand apartments and homes.</p>
          </div>
          <div class="neighborhood-item">
            <h3>Emerging Growth Corridors</h3>
            <p>Strategic plots and new developments offering lower entry points and long-term appreciation potential.</p>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- 8. Client Testimonials -->
  <section class="section">
    <div class="container">
      <div class="section-header">
        <h2>Words From Happy Clients & Investors</h2>
      </div>
      <div class="testimonials-grid">
        <div class="testimonial-card">
          <p class="quote">"Crestline Estates helped us compare three options without pressure and walked us through every document clearly. We moved in ahead of schedule."</p>
          <span class="author">— Tunde & Shade Balogun, Homeowners</span>
        </div>
        <div class="testimonial-card">
          <p class="quote">"Their property management team keeps my apartment well-maintained and always communicates promptly. Rent collection and repairs are completely stress-free."</p>
          <span class="author">— Chinedu Okafor, Property Investor</span>
        </div>
        <div class="testimonial-card">
          <p class="quote">"As a first-time renter, I appreciated how honest and organized the viewing process was. Every detail matched what was promised."</p>
          <span class="author">— Amina Yusuf, Tenant</span>
        </div>
      </div>
    </div>
  </section>

  <!-- 9. About Crestline Estates -->
  <section id="about" class="section section-alt">
    <div class="container about-box">
      <div class="section-header">
        <h2>About Us</h2>
      </div>
      <p>
        Crestline Estates was founded to make buying, renting, and managing real estate simpler, safer, and more transparent. Our team combines deep local market insight with practical client care so individuals, families, and investors can make confident property decisions. Whether you are settling into a new neighborhood or expanding your real estate holdings, we focus on long-term value over quick transactions.
      </p>
      <div class="metrics-grid">
        <div class="metric-card">
          <h3>350+</h3>
          <p>Properties Sold & Leased</p>
        </div>
        <div class="metric-card">
          <h3>98%</h3>
          <p>Client Satisfaction Rate</p>
        </div>
        <div class="metric-card">
          <h3>100%</h3>
          <p>Document-Vetted Listings</p>
        </div>
      </div>
    </div>
  </section>

  <!-- 10. Call-to-Action Banner -->
  <section class="cta-banner">
    <h2>Ready to Tour a Property or List Your Space?</h2>
    <p>Tell us what you are looking for and get a curated list of matching properties—or schedule a valuation and marketing plan for your property.</p>
    <button type="button" class="btn-light" onclick="document.querySelector('#contact').scrollIntoView({ behavior: 'smooth' })">Schedule a Consultation</button>
    <button type="button" class="btn-outline-light" onclick="document.querySelector('#contact-intent').value='Sell'; document.querySelector('#contact').scrollIntoView({ behavior: 'smooth' })">List Your Property</button>
  </section>

  <!-- 11. Contact Section -->
  <section id="contact" class="section">
    <div class="container contact-grid">
      <div class="contact-info">
        <h3>Get in Touch</h3>
        <p><strong>Address:</strong> 14 Admiralty Way / Allen Avenue Corridor</p>
        <p><strong>Phone:</strong> +234 (0) 800 000 0000</p>
        <p><strong>Email:</strong> hello@crestlineestates.example</p>
        <p><strong>Hours:</strong> Monday – Friday: 8:30 AM – 6:00 PM | Saturday: 10:00 AM – 4:00 PM</p>
      </div>
      <form class="contact-form" id="contact-form">
        <div class="form-row">
          <input type="text" placeholder="Full Name" required>
          <input type="email" placeholder="Email Address" required>
        </div>
        <div class="form-row">
          <input type="tel" placeholder="Phone Number" required>
          <select id="contact-intent" required>
            <option value="">I Want To...</option>
            <option value="Buy">Buy</option>
            <option value="Rent">Rent</option>
            <option value="Sell">Sell</option>
            <option value="Manage Property">Manage Property</option>
          </select>
        </div>
        <textarea placeholder="Tell us about what you are looking for..." required></textarea>
        <button type="submit" class="btn-primary">Send Inquiry</button>
        <span class="form-status" id="form-status"></span>
      </form>
    </div>
  </section>
`;

const footer = document.createElement("footer");
footer.innerHTML = `
  <div class="footer-grid">
    <div class="footer-col">
      <h4>Crestline Estates</h4>
      <p>Verified residential homes, modern apartments, and high-value plots backed by transparent titles and dedicated advisors.</p>
    </div>
    <div class="footer-col">
      <h4>Company</h4>
      <ul>
        <li><a href="#about">About Us</a></li>
        <li><a href="#contact">Careers</a></li>
        <li><a href="#properties">Testimonials</a></li>
        <li><a href="#neighborhoods">Blog</a></li>
      </ul>
    </div>
    <div class="footer-col">
      <h4>Properties</h4>
      <ul>
        <li><a href="#properties">Homes for Sale</a></li>
        <li><a href="#properties">Apartments for Rent</a></li>
        <li><a href="#properties">Off-Plan Projects</a></li>
        <li><a href="#properties">Land & Plots</a></li>
      </ul>
    </div>
    <div class="footer-col">
      <h4>Support</h4>
      <ul>
        <li><a href="#contact">Book a Viewing</a></li>
        <li><a href="#contact">Property Valuation</a></li>
        <li><a href="#contact">Privacy Policy</a></li>
        <li><a href="#contact">Terms of Use</a></li>
      </ul>
    </div>
  </div>
  <div class="footer-bottom">
    &copy; ${new Date().getFullYear()} Crestline Estates. All rights reserved.
  </div>
`;

// Append Main & Footer before the script tag
const headerEl = document.querySelector("header");
headerEl.insertAdjacentElement("afterend", main);
main.insertAdjacentElement("afterend", footer);

// Render Properties Function
const propertyGrid = document.querySelector("#property-grid");

function renderProperties(list) {
  if (list.length === 0) {
    propertyGrid.innerHTML = `<p style="grid-column: 1 / -1; text-align: center; color: #4a5d66;">No properties match your selected filters. Try broadening your search.</p>`;
    return;
  }

  propertyGrid.innerHTML = list
    .map(
      (item) => `
      <article class="property-card">
        <div class="property-img-wrap">
          <img src="${item.image}" alt="${item.alt}">
          <span class="property-badge">${item.status}</span>
        </div>
        <div class="property-body">
          <span class="property-location">${item.location}</span>
          <h3>${item.name}</h3>
          <div class="property-price">${item.priceLabel}</div>
          <div class="property-specs">${item.specs}</div>
          <p class="desc">${item.description}</p>
          <a href="#contact" class="btn-primary" style="text-align:center;">Request Details</a>
        </div>
      </article>
    `
    )
    .join("");
}

// Initial Render
renderProperties(propertiesData);

// Search Form Filter Logic
document.querySelector("#property-search-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const loc = document.querySelector("#search-location").value.trim().toLowerCase();
  const type = document.querySelector("#search-type").value;
  const purpose = document.querySelector("#search-purpose").value;
  const budget = Number(document.querySelector("#search-budget").value);

  const filtered = propertiesData.filter((prop) => {
    const matchesLoc = !loc || prop.location.toLowerCase().includes(loc) || prop.name.toLowerCase().includes(loc);
    const matchesType = !type || prop.type === type;
    const matchesPurpose = !purpose || prop.status === purpose;
    const matchesBudget = !budget || prop.priceValue <= budget;
    return matchesLoc && matchesType && matchesPurpose && matchesBudget;
  });

  renderProperties(filtered);
  document.querySelector("#properties").scrollIntoView({ behavior: "smooth" });
});

// Reset Filter on "View All Properties"
document.querySelector("#view-all-btn").addEventListener("click", () => {
  document.querySelector("#property-search-form").reset();
  renderProperties(propertiesData);
});

// Contact Form Feedback
document.querySelector("#contact-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const statusEl = document.querySelector("#form-status");
  statusEl.textContent = "Thank you! Your inquiry has been sent. An advisor will reach out shortly.";
  e.target.reset();
});