const detailsSection = document.getElementById('details');
const quizResult = document.getElementById('quizResult');
const buttons = document.querySelectorAll('button[data-topic]');

const details = {
  commands: {
    title: 'Git Commands',
    text: 'Use git commands to track changes: git init to start a repository, git add to stage files, git commit to save your work, and git push to send changes to GitHub.',
  },
  branches: {
    title: 'Branches',
    text: 'Branches let you work on new ideas without changing the main project. Use git branch and git checkout to switch branches, then git merge when you want to combine changes.',
  },
  pullRequests: {
    title: 'Pull Requests',
    text: 'A pull request is how you ask others to review and accept your changes. It shows what changed and lets teammates comment before merging into the main branch.',
  },
  readme: {
    title: 'README',
    text: 'A README explains what your project is, how to run it, and what files are included. It is the first thing people see on GitHub when visiting your repository.',
  },
};

buttons.forEach((button) => {
  button.addEventListener('click', () => {
    const topic = button.dataset.topic;
    const detail = details[topic];
    if (detail) {
      detailsSection.innerHTML = `
        <h2>${detail.title}</h2>
        <p>${detail.text}</p>
      `;
    }
  });
});

const quizButtons = document.querySelectorAll('button[data-answer]');
quizButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const answer = button.dataset.answer;
    if (answer === 'right') {
      quizResult.textContent = 'Correct! git push uploads your code to GitHub.';
      quizResult.style.color = '#0d3b66';
    } else {
      quizResult.textContent = 'Not quite. Try again!';
      quizResult.style.color = '#d62828';
    }
  });
});
