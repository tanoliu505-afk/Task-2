document.addEventListener('DOMContentLoaded', function() {

   const teamData = [
        {
            name: "Hamna Rafique",
            role: "Lead UI/UX Designer",
            bio: "Hamna brings over 8 years of experience in creating intuitive user interfaces and engaging user experiences. She holds a Master's degree in Interaction Design and has worked with Fortune 500 companies to transform their digital presence. Sarah specializes in user research, wireframing, and prototyping, with a keen eye for minimalist aesthetics that enhance usability.",
            image: "w1.jpg",
            social: {
                linkedin: "#",
                github: "#",
                dribbble: "#"
            },
            skills: ["UI/UX Design", "User Research", "Prototyping", "Figma", "Adobe XD"]
        },
        {
            name: "Abdul Rehman",
            role: "Senior Frontend Developer",
            bio: "Abdul Rehman is a JavaScript specialist with 6 years of experience building responsive web applications. He's proficient in React, Vue, and modern JavaScript frameworks, with a strong focus on performance optimization and clean code architecture. Michael regularly contributes to open-source projects and has published several npm packages widely used in the developer community.",
            image: "m1.jpeg",
            social: {
                linkedin: "#",
                instagram: "#",
                github: "#"
            },
            skills: ["JavaScript", "React", "Vue", "TypeScript", "Performance Optimization"]
        },
        {
            name: "Tasneef Riaz",
            role: "Project Director",
            bio: "With 10+ years in project management, Tasneef ensures our projects are delivered on time and exceed client expectations. Certified as a Scrum Master and PMP, she excels at aligning cross-functional teams and implementing agile methodologies. Emma's background in software development gives her unique insight into technical challenges and team dynamics.",
            image: "w2.jpg",
            social: {
                linkedin: "#",
                github: "#",
                email: "#"
            },
            skills: ["Project Management", "Agile Methodologies", "Team Leadership", "Client Relations", "Risk Management"]
        },
        {
            name: "Umer",
            role: "Backend Architect",
            bio: "Umer specializes in building scalable backend systems and microservice architectures. With expertise in Node.js, Python, and cloud platforms like AWS, he designs systems that handle millions of requests daily. David holds several AWS certifications and frequently speaks at tech conferences about cloud optimization and serverless architectures.",
            image: "m2.webp",
            social: {
                linkedin: "#",
                instagram: "#",
                github: "#"
            },
            skills: ["Node.js", "AWS", "Microservices", "Database Design", "API Development"]
        }
    ];

   
    const modal = document.getElementById('profileModal');
    const modalContent = document.querySelector('.modal-body');
    const closeBtn = document.querySelector('.close-btn');
    const viewProfileBtns = document.querySelectorAll('.view-profile');

    viewProfileBtns.forEach((btn, index) => {
        btn.addEventListener('click', () => {
            const member = teamData[index];
            showModal(member);
        });
    });

    closeBtn.addEventListener('click', () => {
        modal.classList.remove('show');
    });

    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.classList.remove('show');
        }
    });

    function showModal(member) {
        modalContent.innerHTML = `
            <div class="modal-profile">
                <img src="${member.image}" alt="${member.name}" class="modal-image">
                <h2>${member.name}</h2>
                <p class="modal-role">${member.role}</p>
                <div class="modal-social">
                    ${member.social.linkedin ? `<a href="${member.social.linkedin}"><i class="fab fa-linkedin"></i></a>` : ''}
                    ${member.social.instagram ? `<a href="${member.social.instagram}"><i class="fab fa-twitter"></i></a>` : ''}
                    ${member.social.github ? `<a href="${member.social.github}"><i class="fab fa-github"></i></a>` : ''}
                    ${member.social.dribbble ? `<a href="${member.social.dribbble}"><i class="fab fa-dribbble"></i></a>` : ''}
                    ${member.social.email ? `<a href="${member.social.email}"><i class="fas fa-envelope"></i></a>` : ''}
                </div>
                <p class="modal-bio">${member.bio}</p>
                <div class="modal-skills">
                    <h3>Key Skills</h3>
                    <ul>
                        ${member.skills.map(skill => `<li>${skill}</li>`).join('')}
                    </ul>
                </div>
            </div>
        `;
        modal.classList.add('show');
    }

    // Filter functionality
    const filterBtns = document.querySelectorAll('.filter-btn');
    const teamCards = document.querySelectorAll('.team-card');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            
            filterBtns.forEach(btn => btn.classList.remove('active'));
            btn.classList.add('active');

            const filter = btn.dataset.filter;

            teamCards.forEach(card => {
                if (filter === 'all' || card.dataset.role === filter) {
                    card.style.display = 'block';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });
});