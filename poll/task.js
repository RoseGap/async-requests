const API_URL = 'http://localhost:3333/poll';

const titleEl = document.getElementById('poll__title');
const answersEl = document.getElementById('poll__answers');
let currentPoll = null;

async function loadPoll() {
    try {
        const response = await fetch(API_URL);
        if (!response.ok) {
            throw new Error(`HTTP error: ${response.status}`);
        }
        const poll = await response.json();

        currentPoll = poll;
        renderPoll(poll);
    } catch (error) {
        console.error('Ошибка загрузки опроса:', error);
    }
}


function renderPoll(poll) {
    const { title, answers } = poll.data;

    titleEl.textContent = title;

    answersEl.innerHTML = '';

    answers.forEach((answer, index) => {
        const button = document.createElement('button');
        button.className = 'poll__answer';
        button.textContent = answer;
        button.addEventListener('click', () => vote(index));

        answersEl.appendChild(button);
    });
}

async function vote(answerIndex) {

    alert('Спасибо, ваш голос засчитан!');

    try {
        const body = `vote=${currentPoll.id}&answer=${answerIndex}`;

        const response = await fetch(API_URL, {
            method: 'POST',
            headers: {
                'Content-type': 'application/x-www-form-urlencoded',
            },
            body: body,
        });

        if (!response.ok) {
            throw new Error(`HTTP error: ${response.status}`);
        }

        const result = await response.json();

        renderStats(result.stat);
    } catch (error) {
        console.error('Ошибка голосования:', error);
    }
}

function renderStats(stat) {

    answersEl.innerHTML = '';

    const totalVotes = stat.reduce((sum, item) => sum + item.votes, 0);

    stat.forEach((item) => {
        const percent = totalVotes > 0
            ? Math.round((item.votes / totalVotes) * 100)
            : 0;

        const statEl = document.createElement('div');
        statEl.className = 'poll__stat';
        statEl.innerHTML = `
            <div class="poll__answer">${item.answer}</div>
            <div class="poll__percent">${percent}%</div>
        `;
        answersEl.appendChild(statEl);
    });
}
document.addEventListener('DOMContentLoaded', loadPoll);