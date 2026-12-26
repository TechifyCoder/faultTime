import express from 'express';
const app = express();

const PORT = 3000;

app.get('/health',(req,res) => {
    res.status(200).json({
        status:"oK",
        message : "Health verified"
    })
})

app.listen(PORT,() => {
    console.log(`Server is running on port ${PORT}`)
});