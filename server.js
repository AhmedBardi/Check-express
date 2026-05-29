//1 require : import 
const express = require("express")
require("dotenv").config()

//2 Création d'instance d'expresss

const app = express();
// Config + MiddleWare
// les pages 
app.set("view engine", "ejs")
// les images + CSS : il faut un middleware 
app.use(express.static('public'))

// Import de middleWare 
const Dispo = require("./middleware/workingHours")

app.use(Dispo)

// console.log(new Date().getDay())


// 4 routes
// Route pour la page home 
app.get('/',(req,res)=>{
    res.render("home")
})
// Route pour l'affichage de la page services 
app.get('/services', (req,res)=>{
    res.render("services")
})
// route pour l'affichage de la page contact
app.get('/contact', (req,res)=>{
    res.render("contact")
}) 



// ----------------------------------Fin--------------------------------------
// 3 PORT 

const PORT = process.env.PORT

// 4 server running   
app.listen(PORT, (err)=>{
    err? console.log(err) : console.log(`Le serveur est sur http://localhost:${PORT}`)
})