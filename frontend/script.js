document.addEventListener('DOMContentLoaded', () => {
    const scheduleContainer = document.getElementById('schedule');
    const categorySearchInput = document.getElementById('categorySearch');
    const searchButton = document.getElementById('searchButton');
    const resetButton = document.getElementById('resetButton');

    let allScheduleData = []; // To store the original fetched data

    async function fetchSchedule() {
        try {
            const response = await fetch('http://localhost:3000/api/schedule');
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            allScheduleData = await response.json();
            renderSchedule(allScheduleData);
        } catch (error) {
            console.error('Error fetching schedule:', error);
            scheduleContainer.innerHTML = '<p>Failed to load schedule. Please ensure the backend server is running.</p>';
        }
    }

    function renderSchedule(data) {
        scheduleContainer.innerHTML = ''; // Clear previous schedule
        if (data.length === 0) {
            scheduleContainer.innerHTML = '<p>No talks found for the selected category.</p>';
            return;
        }

        data.forEach(item => {
            const itemElement = document.createElement('div');
            itemElement.classList.add('schedule-item', item.type === 'break' ? 'break' : 'talk');

            const timeElement = document.createElement('div');
            timeElement.classList.add('schedule-time');
            timeElement.textContent = `${item.startTime} - ${item.endTime}`;
            itemElement.appendChild(timeElement);

            const detailsElement = document.createElement('div');
            detailsElement.classList.add('schedule-details');

            const titleElement = document.createElement('h3');
            titleElement.textContent = item.title;
            detailsElement.appendChild(titleElement);

            if (item.speakers && item.speakers.length > 0) {
                const speakersElement = document.createElement('p');
                speakersElement.classList.add('speakers');
                speakersElement.textContent = `Speakers: ${item.speakers.join(', ')}`;
                detailsElement.appendChild(speakersElement);
            }

            if (item.category && item.category.length > 0) {
                const categoryWrapper = document.createElement('p');
                item.category.forEach(cat => {
                    const categoryElement = document.createElement('span');
                    categoryElement.classList.add('category');
                    categoryElement.textContent = cat;
                    categoryWrapper.appendChild(categoryElement);
                });
                detailsElement.appendChild(categoryWrapper);
            }

            if (item.description) {
                const descriptionElement = document.createElement('p');
                descriptionElement.classList.add('description');
                descriptionElement.textContent = item.description;
                detailsElement.appendChild(descriptionElement);
            }

            itemElement.appendChild(detailsElement);
            scheduleContainer.appendChild(itemElement);
        });
    }

    function filterScheduleByCategory(searchTerm) {
        const lowerCaseSearchTerm = searchTerm.toLowerCase();
        const filteredData = allScheduleData.filter(item => {
            if (item.type === 'break') {
                return true; // Always show breaks
            }
            return item.category && item.category.some(cat => cat.toLowerCase().includes(lowerCaseSearchTerm));
        });
        renderSchedule(filteredData);
    }

    searchButton.addEventListener('click', () => {
        filterScheduleByCategory(categorySearchInput.value);
    });

    resetButton.addEventListener('click', () => {
        categorySearchInput.value = '';
        renderSchedule(allScheduleData);
    });

    // Initial fetch and render
    fetchSchedule();
});
