// ✅ Firebase Imports
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.12.1/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/12.12.1/firebase-analytics.js";
import { getFirestore, collection, getDocs } from "https://www.gstatic.com/firebasejs/12.12.1/firebase-firestore.js";

// ✅ Firebase Config
const firebaseConfig = {
  apiKey: "AIzaSyAnRflHhVq03UaolsHFICM_CCwsG2Mwd1M",
  authDomain: "seniorjuniorconnect-853f1.firebaseapp.com",
  projectId: "seniorjuniorconnect-853f1",
  storageBucket: "seniorjuniorconnect-853f1.firebasestorage.app",
  messagingSenderId: "75158386341",
  appId: "1:75158386341:web:8d5ed6211e9470eba1ff4c",
  measurementId: "G-84HG0NC6DC"
};

// ✅ Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const db = getFirestore(app);

// ==========================
// 🔹 TESTIMONIALS (UNCHANGED)
// ==========================
const testimonials = [
    {
        id: 1,
        name: "AVINASH KUMAR",
        role: "Junior Computer Science Student",
        text: "Finding a mentor through Senior-Junior Connect completely changed my academic journey.",
        image: "img3.jpeg"
    },
    {
        id: 2,
        name: "Suhani jha",
        role: "Senior Engineering Student",
        text: "Being a mentor on this platform has been incredibly rewarding.",
        image: "img5.jpeg"
    },
    {
        id: 3,
        name: "RAUNAK KUMAR",
        role: "Junior Business Student",
        text: "The guidance I received from my mentor helped me secure a competitive internship.",
        image: "img2.jpeg"
    }
];

// ==========================
// 🔹 DOM ELEMENTS
// ==========================
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');
const loginBtn = document.querySelector('.login-btn');
const registerBtn = document.querySelector('.register-btn');
const loginModal = document.getElementById('login-modal');
const registerModal = document.getElementById('register-modal');
const closeBtns = document.querySelectorAll('.close-modal');
const showRegister = document.getElementById('show-register');
const showLogin = document.getElementById('show-login');
const ctaBtn = document.querySelector('.cta-btn');
const mentorsContainer = document.getElementById('mentors-container');
const testimonialContainer = document.getElementById('testimonial-container');
const prevTestimonial = document.getElementById('prev-testimonial');
const nextTestimonial = document.getElementById('next-testimonial');

// ==========================
// 🔹 MOBILE NAVIGATION
// ==========================
hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navLinks.classList.toggle('active');
});

// ==========================
// 🔹 MODALS
// ==========================
loginBtn.addEventListener('click', () => loginModal.style.display = 'block');
registerBtn.addEventListener('click', () => registerModal.style.display = 'block');
ctaBtn.addEventListener('click', () => registerModal.style.display = 'block');

closeBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        loginModal.style.display = 'none';
        registerModal.style.display = 'none';
    });
});

// ==========================
// 🔥 FETCH MENTORS FROM FIRESTORE
// ==========================
async function fetchMentors() {
    mentorsContainer.innerHTML = "Loading...";

    try {
        const querySnapshot = await getDocs(collection(db, "mentors"));

        const mentors = [];

        querySnapshot.forEach((doc) => {
            mentors.push({
                id: doc.id,
                ...doc.data()
            });
        });

        displayMentors(mentors);

    } catch (error) {
        console.error("Error fetching mentors:", error);
        mentorsContainer.innerHTML = "Error loading mentors";
    }
}

// ==========================
// 🔹 DISPLAY MENTORS (UNCHANGED)
// ==========================
function displayMentors(mentorsArray) {
    mentorsContainer.innerHTML = '';

    if (mentorsArray.length === 0) {
        mentorsContainer.innerHTML = '<p>No mentors found</p>';
        return;
    }

    mentorsArray.forEach(mentor => {
        const mentorCard = document.createElement('div');
        mentorCard.classList.add('mentor-card');

        const skillsHTML = (mentor.skills || []).map(skill =>
            `<span class="skill-tag">${skill}</span>`
        ).join('');

        mentorCard.innerHTML = `
            <div class="mentor-image">
                <img src="${mentor.image}" alt="${mentor.name}">
            </div>
            <div class="mentor-info">
                <h3>${mentor.name}</h3>
                <p class="mentor-field">${mentor.field} • ${mentor.experience} Years</p>
                <p class="mentor-bio">${mentor.bio}</p>
                <div class="mentor-skills">${skillsHTML}</div>
                <button class="connect-btn">Connect</button>
            </div>
        `;

        mentorsContainer.appendChild(mentorCard);
    });
}

// ==========================
// 🔹 TESTIMONIAL SLIDER
// ==========================
function displayTestimonials() {
    testimonialContainer.innerHTML = '';

    const slide = document.createElement('div');
    slide.classList.add('testimonial-slide');

    testimonials.forEach(t => {
        const el = document.createElement('div');
        el.classList.add('testimonial');

        el.innerHTML = `
            <div class="testimonial-header">
                <div class="testimonial-image">
                    <img src="${t.image}">
                </div>
                <div>
                    <h4>${t.name}</h4>
                    <p>${t.role}</p>
                </div>
            </div>
            <p>${t.text}</p>
        `;

        slide.appendChild(el);
    });

    testimonialContainer.appendChild(slide);
}

// ==========================
// 🔹 INIT
// ==========================
window.addEventListener('DOMContentLoaded', () => {
    fetchMentors();      // 🔥 MAIN CHANGE
    displayTestimonials();
});