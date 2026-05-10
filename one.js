const http = require('http');
const url = require('url');

let students = [];

http.createServer((req, res) => {

    if (req.url === '/') {

        res.writeHead(200, { 'Content-Type': 'text/html' });

        res.write(`
            <html>
            <head>
                <title>eLearning System</title>

                <style>
                    body{
                        font-family: Arial;
                        margin: 20px;
                    }

                    h1{
                        color: black;
                    }

                    form{
                        width: 300px;
                    }

                    input, select{
                        width: 100%;
                        margin-top: 10px;
                        padding: 5px;
                    }

                    input[type=submit]{
                        margin-top: 15px;
                    }

                    table{
                        margin-top: 20px;
                        border-collapse: collapse;
                        width: 500px;
                    }

                    table, th, td{
                        border: 1px solid black;
                    }

                    th, td{
                        padding: 8px;
                        text-align: left;
                    }
                </style>
            </head>

            <body>

                <h1>eLearning System</h1>

                <form action="/register" method="get">

                    <input type="text" name="name" placeholder="Enter Name" required>

                    <input type="email" name="email" placeholder="Enter Email" required>

                    <select name="course">
                        <option>Full Stack Development</option>
                        <option>Java Programming</option>
                        <option>Python Programming</option>
                        <option>Node.js</option>
                    </select>

                    <input type="submit" value="Register">

                </form>

                <h2>Registered Students</h2>

                <table>
                    <tr>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Course</th>
                    </tr>

                    ${students.map(s => `
                        <tr>
                            <td>${s.name}</td>
                            <td>${s.email}</td>
                            <td>${s.course}</td>
                        </tr>
                    `).join('')}

                </table>

            </body>
            </html>
        `);

        res.end();
    }

    else if (req.url.startsWith('/register')) {

        const q = url.parse(req.url, true).query;

        students.push({
            name: q.name,
            email: q.email,
            course: q.course
        });

        res.writeHead(302, {
            'Location': '/'
        });

        res.end();
    }

}).listen(3000);

console.log("Server running at http://localhost:3000");