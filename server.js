const express = require('express');
const { exec } = require('child_process');
const fs = require('fs');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static('public'));

// Java Execution Router Engine
app.post('/run-java', (req, res) => {
    const { code } = req.body;
    
    if (!code) {
        return res.json({ output: "Bhai, code toh khaali hai!" });
    }

    const filePath = path.join(__dirname, 'Main.java');

    // 1. Save incoming text code into Main.java temporary file
    fs.writeFile(filePath, code, (err) => {
        if (err) {
            return res.json({ output: "Server Error: File write failed!" });
        }

        // 2. Direct compilation and execution via Render Linux shell core
        exec('javac Main.java && java Main', (error, stdout, stderr) => {
            // Post execution system cleanups
            fs.unlink(filePath, () => {});
            fs.unlink(path.join(__dirname, 'Main.class'), () => {});

            if (error) {
                // Return errors if compiler fails
                return res.json({ output: stderr || error.message });
            }
            // Return raw program outputs back to mobile device screen
            res.json({ output: stdout });
        });
    });
});

app.listen(PORT, () => {
    console.log(`🚀 All-In-One Coding App Server running on port ${PORT}`);
});
