# RepoLens

**Find where to start in any GitHub repository.**

RepoLens is a beginner-friendly tool that helps new developers understand unfamiliar GitHub repositories by identifying important files they should read first.

## Problem

Beginners often struggle when opening an unfamiliar open-source repository because they don't know which files to explore first. RepoLens addresses this problem by providing a simple, prioritized list of important repository files with beginner-friendly explanations.

## Features

- Accepts public GitHub repository URLs.
- Extracts repository details automatically.
- Fetches repository files using the GitHub REST API.
- Prioritizes important files such as README, CONTRIBUTING, and package.json.
- Provides simple explanations of recommended files.
- Offers direct links to view files on GitHub.
- Handles invalid URLs and API errors.

## Technologies Used

- HTML
- CSS
- JavaScript
- GitHub REST API

## Project Structure

```text
repo-lens/
├── index.html
├── style.css
├── script.js
├── README.md
└── .gitignore
```

## Getting Started

### Prerequisites

- A web browser
- Visual Studio Code
- Live Server extension (recommended)

### Installation

1. Clone the repository:

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

2. Open the project folder in Visual Studio Code.

3. Start the application using Live Server.

4. Open the application in your browser.

## How to Use

1. Open RepoLens.
2. Enter a public GitHub repository URL.
3. Click **Analyze Repository**.
4. View the recommended files and their explanations.
5. Click **View on GitHub** to explore a file.

## Limitations

- Currently fetches files from the repository's root directory only.
- Requires an internet connection to access the GitHub API.
- File explanations are based on predefined rules, not AI-generated analysis.

## Future Improvements

- Support nested repository directories.
- Support additional programming languages.
- Improve file recommendations based on project structure.
- Provide more detailed explanations for different file types.

## License

This project is open source and available under the MIT License.