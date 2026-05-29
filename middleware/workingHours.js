//middleware personalisé 
function Dispo(req,res,next){
    const date = new Date()
    const heure = date.getHours()
    const jour = date.getDay() // Dimanche ----> 0
if( jour>0 && jour < 6 && heure >=9 && heure < 17){
    next()
}
else{
    // Message
    // res.send("L'application web n'est disponible que pendant les heures de travail (du lundi au vendredi,  ; de 9 à 17)")
    // Page d'erreur 
    res.render("error")
}
}

module.exports=Dispo