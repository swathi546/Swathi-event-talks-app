const initialTalksData = [
    {
        id: 'talk1',
        title: 'Introduction to WebAssembly',
        speakers: ['Alice Johnson'],
        categories: ['Web Development', 'Performance'],
        duration: 60, // minutes
        description: 'A deep dive into WebAssembly, its benefits, and how it's changing web development.'
    },
    {
        id: 'talk2',
        title: 'Understanding Modern JavaScript Frameworks',
        speakers: ['Bob Williams', 'Charlie Brown'],
        categories: ['JavaScript', 'Frontend', 'Frameworks'],
        duration: 60,
        description: 'Explore the pros and cons of popular JavaScript frameworks like React, Vue, and Angular.'
    },
    {
        id: 'talk3',
        title: 'Containerization with Docker and Kubernetes',
        speakers: ['David Green'],
        categories: ['DevOps', 'Cloud', 'Containers'],
        duration: 60,
        description: 'Learn how to containerize your applications with Docker and orchestrate them with Kubernetes.'
    },
    {
        id: 'talk4',
        title: 'Effective API Design using GraphQL',
        speakers: ['Eve Davis', 'Frank White'],
        categories: ['API', 'Backend', 'GraphQL'],
        duration: 60,
        description: 'Discover best practices for designing flexible and efficient APIs with GraphQL.'
    },
    {
        id: 'talk5',
        title: 'Machine Learning in the Browser',
        speakers: ['Grace Black'],
        categories: ['Machine Learning', 'Frontend', 'AI'],
        duration: 60,
        description: 'Explore the exciting world of running machine learning models directly in your web browser.'
    },
    {
        id: 'talk6',
        title: 'Building Scalable Microservices with Node.js',
        speakers: ['Harry Jones'],
        categories: ['Node.js', 'Backend', 'Microservices'],
        duration: 60,
        description: 'Best practices and patterns for developing robust and scalable microservices using Node.js.'
    }
];

function formatTime(date) {
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

// This function will now take the current list of talks (which might be filtered)
// and generate the full day's schedule including breaks.
function generateFullSchedule(currentTalks) {
    let currentTime = new Date();
    currentTime.setHours(10, 0, 0, 0); // Event starts at 10:00 AM

    const fullDaySchedule = [];
    let talkCounter = 0;

    // Loop through the talks to calculate their times and insert lunch
    for (let i = 0; i < currentTalks.length; i++) {
        // Check for 12 PM lunch break
        if (currentTime.getHours() === 12 && currentTime.getMinutes() === 0) {
            const lunchStartTime = new Date(currentTime);
            currentTime.setMinutes(currentTime.getMinutes() + 60); // 1 hour lunch
            fullDaySchedule.push({
                type: 'break',
                title: 'Lunch Break',
                startTime: formatTime(lunchStartTime),
                endTime: formatTime(currentTime),
                duration: 60
            });
        }

        const talk = currentTalks[i];
        const talkStartTime = new Date(currentTime);
        currentTime.setMinutes(currentTime.getMinutes() + talk.duration);
        const talkEndTime = new Date(currentTime);

        fullDaySchedule.push({
            ...talk,
            type: 'talk',
            startTime: formatTime(talkStartTime),
            endTime: formatTime(talkEndTime)
        });

        // Add 10-minute transition, but not after the last talk
        if (i < currentTalks.length - 1) {
            currentTime.setMinutes(currentTime.getMinutes() + 10);
        }
    }
    return fullDaySchedule;
}

function renderSchedule(filteredTalks = initialTalksData) {
    const scheduleContainer = document.getElementById('schedule-container');
    scheduleContainer.innerHTML = ''; // Clear previous schedule

    const currentSchedule = generateFullSchedule(filteredTalks);

    currentSchedule.forEach(item => {
        if (item.type === 'talk') {
            const talkCard = document.createElement('div');
            talkCard.className = 'talk-card';
            talkCard.innerHTML = `
                <div class="talk-time">${item.startTime} - ${item.endTime}</div>
                <h3 class="talk-title">${item.title}</h3>
                <div class="talk-speakers">Speaker(s): ${item.speakers.join(', ')}</div>
                <div class="talk-categories">Categories: ${item.categories.map(cat => `<span>${cat}</span>`).join('')}</div>
                <div class="talk-description">${item.description}</div>
            `;
            talkCard.querySelector('.talk-title').addEventListener('click', () => {
                talkCard.querySelector('.talk-description').classList.toggle('expanded');
            });
            scheduleContainer.appendChild(talkCard);
        } else if (item.type === 'break') {
            const breakCard = document.createElement('div');
            breakCard.className = 'lunch-break';
            breakCard.innerHTML = `
                <div class="talk-time">${item.startTime} - ${item.endTime}</div>
                <h3>${item.title}</h3>
            `;
            scheduleContainer.appendChild(breakCard);
        }
    });
}

function filterTalks() {
    const searchTerm = document.getElementById('category-search').value.toLowerCase();
    let filtered = initialTalksData;

    if (searchTerm) {
        filtered = initialTalksData.filter(talk =>
            talk.categories.some(category => category.toLowerCase().includes(searchTerm))
        );
    }
    renderSchedule(filtered);
}

document.addEventListener('DOMContentLoaded', () => {
    renderSchedule(); // Initial render of the full schedule
    document.getElementById('category-search').addEventListener('input', filterTalks);
});
