// Function to extract the username and repository name from a GitHub URL
function extractRepositoryDetails(url) {
    try {
        const urlObj = new URL(url.trim());

        if (
            (urlObj.protocol === 'https:' || urlObj.protocol === 'http:') &&
            urlObj.hostname === 'github.com'
        ) {
            const pathParts = urlObj.pathname.split('/').filter(Boolean);

            if (pathParts.length === 2) {
                return {
                    username: pathParts[0],
                    repository: pathParts[1].replace(/\.git$/, '')
                };
            }
        }

        return null;
    } catch (error) {
        return null;
    }
}

// Function to fetch the root contents of a public GitHub repository
async function fetchRepositoryFiles(username, repository) {
    const url = `https://api.github.com/repos/${username}/${repository}/contents/`;
    const response = await fetch(url);

    if (!response.ok) {
        throw new Error(`GitHub API error. Status: ${response.status}`);
    }

    return await response.json();
}

// Function to rank important repository files for beginners
// Function to rank important repository files for beginners
function rankRepositoryFiles(files) {
    const priority = {
        'README': 1,
        'README.md': 1,
        'CONTRIBUTING.md': 2,
        'package.json': 3,
        'index.js': 4,
        'app.js': 5,
        'main.js': 6
    };

    const filteredFiles = files.filter(file => {
        if (file.type !== 'file') return false;

        const name = file.name.toLowerCase();

        if (name.startsWith('.')) return false;

        return (
            name === 'readme' ||
            name.startsWith('readme.') ||
            name === 'contributing.md' ||
            name === 'package.json' ||
            /\.(js|jsx|ts|tsx|py|java|c|cpp|go|rs|html|css)$/i.test(name)
        );
    });

    filteredFiles.sort((a, b) => {
        const priorityA = priority[a.name] || 7;
        const priorityB = priority[b.name] || 7;

        return priorityA - priorityB ||
            a.name.localeCompare(b.name);
    });

    return filteredFiles.slice(0, 5);
}

// Function to generate beginner-friendly explanations
// Function to generate beginner-friendly explanations for repository files
function explainRepositoryFile(file) {
    const explanations = {
        'README.md': 'Start here! This file explains what the project does and how to install and run it.',
        'README': 'Start here! This file explains what the project does and provides important project information.',
        'CONTRIBUTING.md': 'This file explains how you can contribute to the project.',
        'package.json': 'This file contains project information, dependencies and useful commands.',
        'index.js': 'This file is usually an entry point where the application starts.',
        'app.js': 'This file usually contains the main application logic.',
        'main.js': 'This file usually contains the main code that starts the application.',
        'index.html': 'This file defines the main structure and content of the webpage.',
        'styles.css': 'This file controls the appearance, layout and styling of the webpage.',
        'style.css': 'This file controls the appearance, layout and styling of the webpage.'
    };

    return explanations[file.name] ||
        `This file (${file.path}) may contain important parts of the project's code or structure.`;
}

// Function to display recommended repository files
function displayRepositoryResults(files) {
    const resultsElement = document.getElementById('results');

    if (!resultsElement) {
        throw new Error('Results element not found.');
    }

    resultsElement.replaceChildren();

    files.forEach(file => {
        const resultElement = document.createElement('div');
        resultElement.classList.add('file-result');

        const heading = document.createElement('h3');
        heading.textContent = file.name;

        const description = document.createElement('p');
        description.textContent = explainRepositoryFile(file);

        const link = document.createElement('a');
        link.href = file.html_url;
        link.textContent = 'View on GitHub';
        link.target = '_blank';
        link.rel = 'noopener noreferrer';

        resultElement.appendChild(heading);
        resultElement.appendChild(description);
        resultElement.appendChild(link);

        resultsElement.appendChild(resultElement);
    });
}

// Handle repository form submission
document.getElementById('repoForm').addEventListener('submit', async function(event) {
    event.preventDefault();

    const errorElement = document.getElementById('error');
    const loadingElement = document.getElementById('loading');
    const resultsElement = document.getElementById('results');
    const repositoryUrl = document.getElementById('repositoryUrl').value;

    errorElement.textContent = '';
    resultsElement.replaceChildren();

    const repositoryDetails = extractRepositoryDetails(repositoryUrl);

    if (!repositoryDetails) {
        errorElement.textContent = 'Please enter a valid GitHub repository URL.';
        return;
    }

    loadingElement.style.display = 'block';

    try {
        const files = await fetchRepositoryFiles(
            repositoryDetails.username,
            repositoryDetails.repository
        );

        if (!Array.isArray(files) || files.length === 0) {
            throw new Error('No repository files found.');
        }

        const rankedFiles = rankRepositoryFiles(files);

        if (rankedFiles.length === 0) {
            throw new Error('No suitable files found in this repository.');
        }

        displayRepositoryResults(rankedFiles);

    } catch (error) {
        errorElement.textContent = error.message;
    } finally {
        loadingElement.style.display = 'none';
    }
});