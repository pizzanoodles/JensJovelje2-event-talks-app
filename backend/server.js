const express = require('express');
const cors = require('cors'); // Required for frontend to fetch from a different port
const app = express();
const port = 3000;

app.use(cors()); // Enable CORS

// --- Placeholder Data and Schedule Generation ---
const placeholderTalks = [
    {
        id: 'talk1',
        title: 'The Future of AI in Software Development',
        speakers: ['Dr. Anya Sharma'],
        category: ['AI', 'Software Engineering'],
        duration: 60, // minutes
        description: 'Explore the revolutionary impact of artificial intelligence on modern software development practices and tools.'
    },
    {
        id: 'talk2',
        title: 'Mastering Microservices with Node.js',
        speakers: ['John Doe', 'Jane Smith'],
        category: ['Backend', 'Node.js', 'Architecture'],
        duration: 60,
        description: 'A deep dive into designing, building, and deploying scalable microservices using Node.js and related technologies.'
    },
    {
        id: 'talk3',
        title: 'Frontend Performance Optimization',
        speakers: ['Alice Johnson'],
        category: ['Frontend', 'Web Performance'],
        duration: 60,
        description: 'Learn advanced techniques to boost your web application\\\'s speed and responsiveness for a better user experience.'
    },
    {
        id: 'talk4',
        title: 'Demystifying Blockchain for Developers',
        speakers: ['Bob Williams'],
        category: ['Blockchain', 'Security'],
        duration: 60,
        description: 'Understand the core concepts of blockchain technology and its potential applications beyond cryptocurrencies.'
    },
    {
        id: 'talk5',
        title: 'Cloud Native Development with Kubernetes',
        speakers: ['Maria Garcia'],
        category: ['Cloud', 'DevOps', 'Kubernetes'],
        duration: 60,
        description: 'An introduction to building and deploying applications on Kubernetes, focusing on best practices for cloud-native development.'
    },
    {
        id: 'talk6',
        title: 'Effective Data Visualization Techniques',
        speakers: ['David Lee'],
        category: ['Data Science', 'Frontend'],
        duration: 60,
        description: 'Discover powerful methods and tools for creating insightful and engaging data visualizations.'
    },
];

function generateScheduleData() {
    const schedule = [];
    let currentTime = new Date();
    currentTime.setHours(10, 0, 0, 0); // Event starts at 10:00 AM

    let talkIndex = 0;
    const totalTalks = placeholderTalks.length;

    while (talkIndex < totalTalks) {
        // Add a talk
        const talk = { ...placeholderTalks[talkIndex] };
        talk.startTime = currentTime.toTimeString().substring(0, 5);
        currentTime.setMinutes(currentTime.getMinutes() + talk.duration); // Add talk duration
        talk.endTime = currentTime.toTimeString().substring(0, 5);
        schedule.push(talk);
        talkIndex++;

        if (talkIndex < totalTalks) {
            // Add transition after each talk (except the last one)
            const transition = {
                id: `transition${talkIndex}`,
                title: 'Transition',
                type: 'break',
                duration: 10,
                startTime: currentTime.toTimeString().substring(0, 5),
            };
            currentTime.setMinutes(currentTime.getMinutes() + transition.duration);
            transition.endTime = currentTime.toTimeString().substring(0, 5);
            schedule.push(transition);

            // Insert lunch break after the second talk
            if (talkIndex === 2) {
                const lunchBreak = {
                    id: 'lunch',
                    title: 'Lunch Break',
                    type: 'break',
                    duration: 60,
                    startTime: currentTime.toTimeString().substring(0, 5),
                };
                currentTime.setMinutes(currentTime.getMinutes() + lunchBreak.duration);
                lunchBreak.endTime = currentTime.toTimeString().substring(0, 5);
                schedule.push(lunchBreak);

                // Add another transition after lunch if there are more talks
                if (talkIndex < totalTalks) {
                    const postLunchTransition = {
                        id: `transitionPostLunch`,
                        title: 'Transition',
                        type: 'break',
                        duration: 10,
                        startTime: currentTime.toTimeString().substring(0, 5),
                    };
                    currentTime.setMinutes(currentTime.getMinutes() + postLunchTransition.duration);
                    postLunchTransition.endTime = currentTime.toTimeString().substring(0, 5);
                    schedule.push(postLunchTransition);
                }
            }
        }
    }

    return schedule;
}

const conferenceSchedule = generateScheduleData();

// API endpoint for the schedule
app.get('/api/schedule', (req, res) => {
    res.json(conferenceSchedule);
});

// Start the server
app.listen(port, () => {
    console.log(`Backend server listening at http://localhost:${port}`);
});
