# AI Development Log

## 1. Model Used
I used Qwen2.5-Coder 1.5B Instruct through Ollama to help develop RepoLens locally.
Hugging Face: https://huggingface.co/Qwen/Qwen2.5-Coder-1.5B-Instruct
License: Apache 2.0

## 2. Most Helpful Prompt
My most helpful prompt was the initial project-planning prompt, where I asked Qwen to suggest a development plan, architecture, folder structure, main features and technical challenges for RepoLens.
It helped me understand how to organize the project and plan its development before writing code.

## 3. When AI Was Wrong
During development, I found that the file-ranking logic did not handle README files without the .md extension. I discovered this while testing RepoLens with the octocat/Hello-World repository. I corrected the logic to recognize both README and README.md and tested it again to verify the fix.

## 4. Important Decision I Made
I decided to keep RepoLens simple and beginner-friendly by focusing on recommending important repository files with explanations. I avoided adding unnecessary features so that the tool would solve one specific beginner problem effectively.