let slideIndex = 0;
const slides = document.querySelectorAll('.carousel-slide');

function showSlides() {
    slides.forEach((slide, index) => {
        slide.style.opacity = '0';
    });
    slideIndex++;
    if (slideIndex > slides.length) {
        slideIndex = 1;
    }
    slides[slideIndex - 1].style.opacity = '1';
    setTimeout(showSlides, 7000); // Change slide every 5 seconds
}

function changeSlide(n) {
    slideIndex += n - 1;
    showSlides();
}

window.onload = showSlides;



//Email Subscription
document.getElementById("subscribe-form").addEventListener("submit", function (e) {
    e.preventDefault();
    const email = e.target.email.value;
    if (email) {
      alert("Thank you for subscribing! We'll keep you updated.");
      // Add logic to save email to a list or send via API
    }
  });



//MAPS
function initMap() {
    const tasiaLocation = { lat: -1.289375, lng: 36.851961 }; // Coordinates for Tasia, Nairobi
    const map = new google.maps.Map(document.getElementById("google-map"), {
      zoom: 14,
      center: tasiaLocation,
    });
  
    const marker = new google.maps.Marker({
      position: tasiaLocation,
      map: map,
      title: "Butonge Engineering Systems Limited",
    });
  }
  

  //FAQ
  document.querySelectorAll('.faq-question').forEach((item) => {
    item.addEventListener('click', () => {
        const answer = item.nextElementSibling;
        answer.style.display = answer.style.display === 'block' ? 'none' : 'block';
    });
});

// Scroll effect: Scale background image
window.addEventListener('scroll', function () {
  let bgImage = document.querySelector('.background-img');
  let scrollPos = window.scrollY / 3;
  bgImage.style.transform = `scale(${1 + scrollPos / 100})`;
});

// Hover animation effect
function hoverEffect(element) {
  element.style.background = "rgba(139, 197, 66, 0.9)";
  element.style.transform = "scale(1.08)";
}

function removeHover(element) {
  element.style.background = "rgba(26, 40, 83, 0.9)";
  element.style.transform = "scale(1)";
}



function moveSlide(step) {
  const slides = document.querySelector(".testimonial-carousel");
  const totalSlides = document.querySelectorAll(".testimonial-item").length;

  slideIndex += step;

  if (slideIndex >= totalSlides) {
    slideIndex = 0;
  } else if (slideIndex < 0) {
    slideIndex = totalSlides - 1;
  }

  slides.style.transform = `translateX(${-slideIndex * 100}%)`;
}

// Auto slide every 5 seconds
setInterval(() => moveSlide(1), 5000);


function toggleMenu() {
  const menu = document.querySelector(".nav-links");
  menu.classList.toggle("active");
}


//Mobile Menu Close
document.addEventListener("DOMContentLoaded", function () {
  const menuToggle = document.querySelector(".menu-toggle");
  const mobileMenu = document.querySelector(".mobile-menu");

  // Toggle menu on click
  menuToggle.addEventListener("click", function (event) {
      mobileMenu.classList.toggle("active");
      event.stopPropagation(); // Prevents click from bubbling to document
  });

  // Close menu when clicking outside
  document.addEventListener("click", function (event) {
      if (!menuToggle.contains(event.target) && !mobileMenu.contains(event.target)) {
          mobileMenu.classList.remove("active");
      }
  });

  // Close menu on scroll
  window.addEventListener("scroll", function () {
      mobileMenu.classList.remove("active");
  });
});




//INDUSTRIES PAGE
function openPopup(industry) {
  const industryData = {
      "water": {
          title: "Water & Wastewater Engineering",
          img: "img/water.jpg",
          text: "Butonge Engineering specializes in water treatment, distribution, and wastewater management. We provide state-of-the-art purification systems, sustainable pipeline solutions, and wastewater treatment plants. Our engineering expertise ensures efficient water management, compliance with environmental regulations, and safe distribution networks. We work with municipalities, industries, and private enterprises to enhance water access and sustainability."
      },
      "energy": {
          title: "Energy & Power Solutions",
          img: "img/electrical1.jpg",
          text: "Our expertise in energy solutions includes renewable energy systems, power grid infrastructure, and industrial energy management. Butonge Engineering ensures a steady power supply with solar, wind, and hydroelectric technologies. We optimize energy efficiency, reduce costs, and implement smart grids for seamless power distribution."
      },
      "Construction": {
          title: "Construction & Infrastructure",
          img: "img/hero.jpg",
          text: "The construction and infrastructure industry requires precision engineering and sustainable solutions to support urban development, transportation, and industrial growth. Butonge Engineering specializes in structural engineering for roads, bridges, commercial buildings, and industrial facilities. We integrate advanced materials, seismic-resistant designs, and energy-efficient construction methods to ensure longevity and cost-effectiveness. Our expertise extends to civil works, steel structures, and prefabricated building solutions that minimize project timelines while maintaining high-quality standards. We also provide project management, site supervision, and compliance assurance to meet regulatory requirements. Whether for public infrastructure or private developments, we offer innovative solutions that enhance efficiency, durability, and environmental sustainability."
      },
      "Manufacturing": {
          title: "Manufacturing & Industrial Plant Solutions",
          img: "img/gas.jpg",
          text: "Manufacturing plants require high-performance engineering solutions to enhance production efficiency, automation, and sustainability. Butonge Engineering provides tailored mechanical, electrical, and automation systems for industrial operations. Our expertise includes the installation, maintenance, and optimization of assembly lines, robotics, hydraulic and pneumatic systems, and industrial automation technologies. We also focus on energy-efficient machinery, process control systems, and waste reduction strategies, ensuring compliance with international industry standards. By integrating IoT-based monitoring and predictive maintenance solutions, we help manufacturers reduce downtime, improve productivity, and lower operational costs. Our goal is to keep industries at the forefront of innovation and sustainability."
      },
      "Oil": {
          title: "Oil, Gas & Petrochemical Solutions",
          img: "img/hero2.jpg",
          text: "The oil and gas industry demands high safety standards, efficiency, and compliance with environmental regulations. Butonge Engineering delivers engineering solutions for petroleum storage, distribution, and refining operations. Our services include the installation, maintenance, and safety inspection of fuel stations, oil refineries, gas pipelines, and petrochemical plants. We implement advanced leak detection systems, pressure monitoring, and automated fuel management solutions to enhance safety, efficiency, and cost-effectiveness. Our expertise extends to tank fabrication, pump systems, and corrosion-resistant pipeline installations, ensuring the longevity of oil and gas infrastructure. We prioritize environmental protection, incorporating spill prevention measures and emissions reduction technologies into every project"
      },
      "Automotive": {
          title: "Automotive & Transportation Solutions",
          img: "img/petroleum.jpg",
          text: "The automotive and transportation industry requires precision engineering and automation for efficient vehicle production, maintenance, and fleet management. Butonge Engineering supports automobile manufacturers, transport companies, and logistics firms with innovative solutions that optimize performance and sustainability. We specialize in vehicle assembly plant automation, electric vehicle (EV) infrastructure, and fleet management systems. Our engineering solutions also include automated production lines, energy-efficient manufacturing processes, and smart transport monitoring systems. By integrating advanced diagnostics, predictive maintenance, and intelligent tracking, we help businesses reduce costs, improve safety, and enhance overall operational efficiency"
      },
      "Agriculture": {
          title: "Agriculture & Food Processing Solutions",
          img: "img/food.jpg",
          text: "The agricultural sector is rapidly evolving with technological advancements in irrigation, mechanization, and food processing. Butonge Engineering provides engineering solutions that optimize agricultural production, storage, and processing operations. We specialize in automated irrigation systems, cold storage facilities, and advanced food processing technologies that enhance efficiency and sustainability.Our expertise includes greenhouse automation, precision farming tools, and energy-efficient milling systems that maximize yield while reducing water and energy consumption. We also develop post-harvest storage solutions, packaging automation, and waste recycling systems, ensuring minimal losses and higher profitability for agribusinesses."
      },
      "Healthcare": {
          title: "Healthcare & Pharmaceutical Solutions",
          img: "img/dawa.png",
          text: "The healthcare and pharmaceutical industries require cutting-edge engineering solutions to support hospitals, laboratories, and pharmaceutical production facilities. Butonge Engineering specializes in medical gas systems, hospital HVAC installations, and pharmaceutical manufacturing equipment to ensure high safety and operational efficiency. We provide sterile environment solutions, cleanroom technologies, and automated drug manufacturing systems that meet strict healthcare regulations and international safety standards. Our expertise also includes waste management systems, hospital power backup solutions, and advanced biomedical equipment servicing, ensuring uninterrupted healthcare services. By integrating state-of-the-art technology, regulatory compliance, and efficient facility management, we help healthcare providers enhance patient care, streamline operations, and improve pharmaceutical production quality."
      },
  };

  document.getElementById("popup-title").innerText = industryData[industry].title;
  document.getElementById("popup-img").src = industryData[industry].img;
  document.getElementById("popup-text").innerText = industryData[industry].text;
  document.getElementById("industryPopup").style.display = "block";
}

function closePopup() {
  document.getElementById("industryPopup").style.display = "none";
}



