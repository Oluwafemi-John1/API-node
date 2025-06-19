const express = require('express')
const app = express()
const port = 5555
const home = "/"
const htmlPage = "/html"

const allStudents = [
    {name: 'Ayanfeoluwa', age: 20, course: 'Computer Science'},
    {name: 'Toluwani', age: 21, course: 'Software Engineering'},
    {name: 'Toluwalase', age: 22, course: 'Data Science'},
    {name: 'Oluwatobi', age: 23, course: 'Cyber Security'},
    {name: 'Oluwatimilehin', age: 24, course: 'Information Technology'},
    {name: 'Oluwatimilarinatieyinatiwaju', age: 25, course: 'Artificial Intelligence'},
]

app.get('/api',(req, res)=>{
    try {
        res.status(201).json({message: allStudents})
    } catch (error) {
        res.status(503).json({message: error})
    }
})

app.get(home, (request, response)=>{
    console.log('/ has been accessed');
    response.send('Hi, we can now take our cold zobo')
})

app.get(htmlPage, (req, res)=>{
    console.log('HTML page called for');
    console.log(__dirname);
    // res.sendFile(__dirname+'/index.html')
    res.sendFile(`${__dirname}/index.html`)
})






app.listen(port,()=>{
    console.log(`Server running at ${port}`);
})