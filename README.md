# Password Generator

A simple password generator app made with HTML, CSS and vanilla JS. Created as a university project.

## Screenshot

![Password Generator](img/screenshot.png)

## What it does

- generates a random password based on selected options
- you can set the length (6–30 characters)
- choose what to include: uppercase, lowercase, numbers, special characters
- shows password strength (weak / medium / strong)
- copy to clipboard button

## How to run

Just open `index.html` in a browser, that's it.

Or with Docker:

```bash
docker compose up
```

Then go to http://localhost:8080

## Project structure

```
Password Generator/
├── index.html
├── style.css
├── script.js
├── docker-compose.yml
├── dockerfile
└── img/
    ├── password-protection_15254518.png
    └── screenshot.png
```

## Built with

- HTML5
- CSS3
- JavaScript
- Docker + Nginx
