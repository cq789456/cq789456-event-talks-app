const TALKS_DATA = [
    {
        id: 'talk1',
        title: 'The Future of AI in Web Development',
        speakers: ['Alice Johnson'],
        category: ['AI', 'Web Development', 'JavaScript'],
        duration: 60,
        description: 'Explore how artificial intelligence is reshaping web development, from intelligent user interfaces to automated code generation and beyond. We'll look at practical examples and emerging trends.'
    },
    {
        id: 'talk2',
        title: 'Mastering Cloud Native Architectures',
        speakers: ['Bob Smith', 'Carol White'],
        category: ['Cloud', 'Architecture', 'DevOps'],
        duration: 60,
        description: 'A deep dive into building scalable and resilient applications using cloud-native principles. This session covers containers, microservices, serverless, and orchestration tools like Kubernetes.'
    },
    {
        id: 'talk3',
        title: 'Securing Your Applications in a Hostile World',
        speakers: ['David Green'],
        category: ['Security', 'Best Practices', 'Backend'],
        duration: 60,
        description: 'Learn essential security practices to protect your web and mobile applications from common vulnerabilities. Topics include authentication, authorization, data encryption, and threat modeling.'
    },
    {
        id: 'lunch',
        title: 'Lunch Break',
        description: 'Enjoy a delicious lunch and network with fellow attendees.',
        duration: 60,
        isBreak: true
    },
    {
        id: 'talk4',
        title: 'Effective Data Visualization with Modern JavaScript',
        speakers: ['Eve Black'],
        category: ['Data Science', 'JavaScript', 'Frontend'],
        duration: 60,
        description: 'Uncover the power of D3.js and other modern JavaScript libraries to create compelling and interactive data visualizations. Bring your data to life!'
    },
    {
        id: 'talk5',
        title: 'Beyond Relational: NoSQL Databases Explained',
        speakers: ['Frank Blue'],
        category: ['Databases', 'Backend', 'Data Management'],
        duration: 60,
        description: 'Understand the different types of NoSQL databases (document, key-value, columnar, graph) and when to choose them over traditional relational databases for your projects.'
    },
    {
        id: 'talk6',
        title: 'Continuous Delivery: Automating Your Software Pipeline',
        speakers: ['Grace Lee', 'Henry King'],
        category: ['DevOps', 'Automation', 'CI/CD'],
        duration: 60,
        description: 'Build a robust and efficient continuous delivery pipeline that automates testing, deployment, and monitoring. Reduce lead time and improve release quality.'
    }
];

const EVENT_START_TIME_HOUR = 10;
const EVENT_START_TIME_MINUTE = 0;
const TRANSITION_TIME_MINUTES = 10;

function formatTime(date) {
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

function generateSchedule(talks) {
    let currentHour = EVENT_START_TIME_HOUR;
    let currentMinute = EVENT_START_TIME_MINUTE;
    const schedule = [];

    talks.forEach(talk => {
        if (talk.id !== 'lunch' && schedule.length > 0) {
            // Add transition time before talks, but not before the very first item
            currentMinute += TRANSITION_TIME_MINUTES;
        }

        let startTime = new Date();
        startTime.setHours(currentHour, currentMinute, 0, 0);

        currentMinute += talk.duration;
        let endTime = new Date();
        endTime.setHours(currentHour, currentMinute, 0, 0);

        // Adjust hours if minutes exceed 59
        if (currentMinute >= 60) {
            currentHour += Math.floor(currentMinute / 60);
            currentMinute %= 60;
            startTime.setHours(currentHour - Math.floor(talk.duration / 60), currentMinute - (talk.duration % 60), 0, 0);
            endTime.setHours(currentHour, currentMinute, 0, 0);
        }

        schedule.push({
            ...talk,
            startTime: formatTime(startTime),
            endTime: formatTime(endTime),
            startDateTime: startTime,
            endDateTime: endTime
        });
    });

    return schedule;
}

function renderSchedule(scheduleData, containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;

    container.innerHTML = ''; // Clear previous content

    if (scheduleData.length === 0) {
        container.innerHTML = '<p class="no-results">No talks found matching your search criteria.</p>';
        return;
    }

    scheduleData.forEach(item => {
        if (item.isBreak) {
            container.innerHTML += `
                <div class="break-card">
                    ${item.title}
                    <span>${item.startTime} - ${item.endTime}</span>
                </div>
            `;
        } else {
            container.innerHTML += `
                <div class="talk-card">
                    <div>
                        <div class="time">${item.startTime} - ${item.endTime}</div>
                        <h3>${item.title}</h3>
                        <p class="speakers">Speakers: ${item.speakers.join(', ')}</p>
                        <p>${item.description}</p>
                    </div>
                    <div class="categories">
                        ${item.category.map(cat => `<span class="category-tag">${cat}</span>`).join('')}
                    </div>
                </div>
            `;
        }
    });
}

function initSearch(scheduleData) {
    const searchInput = document.getElementById('category-search');
    searchInput.addEventListener('input', (event) => {
        const searchTerm = event.target.value.toLowerCase();
        const filteredSchedule = scheduleData.filter(item => {
            if (item.isBreak) return true; // Always show breaks
            return item.category.some(cat => cat.toLowerCase().includes(searchTerm));
        });
        renderSchedule(filteredSchedule, 'schedule-list');
    });
}

// Main execution
const fullSchedule = generateSchedule(TALKS_DATA);
renderSchedule(fullSchedule, 'schedule-list');
initSearch(fullSchedule);