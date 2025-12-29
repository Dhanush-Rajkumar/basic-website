const express = require('express');
const app = express();
const PORT = 3000;

// In-memory visit counter (just for fun)
let visitCount = 0;

// The entire HTML page as a string
const htmlPage = `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>My Simple Website</title>
    <style>
        body {
            font-family: Arial, sans-serif;
            margin: 0;
            background-color: #f4f4f4;
        }
        header {
            background-color: #4CAF50;
            color: white;
            padding: 15px;
            text-align: center;
        }
        main {
            padding: 20px;
            text-align: center;
        }
        footer {
            background-color: #333;
            color: white;
            text-align: center;
            padding: 10px;
            position: fixed;
            bottom: 0;
            width: 100%;
        }
        button {
            padding: 12px 20px;
            font-size: 16px;
            background-color: #4CAF50;
            color: white;
            border: none;
            cursor: pointer;
            border-radius: 5px;
        }
        button:hover {
            background-color: #45a049;
        }
        #message {
            margin-top: 20px;
            font-size: 18px;
        }
    </style>
</head>
<body>
<header>
    <h1>Welcome to My Website</h1>
    <p>This is a simple full-stack site in ONE file!</p>
</header>
<main>
    <h2>About</h2>
    <p>This website has a real backend — all in a single file.</p>
    <button id="greetButton">Click Me for Backend Message</button>
    <p id="message"></p>
</main>
<footer>
    <p>© 2025 My Website • Visitors: <span id="visits">loading...</span></p>
</footer>

<script>
    // Update visitor count on page load
    fetch('/api/visits')
        .then(res => res.json())
        .then(data => {
            document.getElementById('visits').textContent = data.count;
        });

    // Button click → call backend
    document.getElementById('greetButton').addEventListener('click', async () => {
        try {
            const res = await fetch('/api/greet');
            const data = await res.json();
            document.getElementById('message').textContent = data.message;
            document.getElementById('message').style.color = 'green';
        } catch (err) {
            document.getElementById('message').textContent = 'Backend error!';
            document.getElementById('message').style.color = 'red';
        }
    });
</script>
</body>
</html>
`;

// Serve the HTML for root route
app.get('/', (req, res) => {
    visitCount++;  // Increment on each visit
    res.send(htmlPage);
});

// Backend API: Greeting
app.get('/api/greet', (req, res) => {
    res.json({
        message: 'Hello from the backend! Thanks for clicking 😊'
    });
});

// Backend API: Visitor count
app.get('/api/visits', (req, res) => {
    res.json({ count: visitCount });
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running! Open http://localhost:${PORT} in your browser`);
});
