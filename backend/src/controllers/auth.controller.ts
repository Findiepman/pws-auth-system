import { Request, Response} from "express"
import { findUserbyUsername,createUser } from "../models/user"
import { hashPassword, verifyPassword } from "../utils/hash"


// Controller: oftewel de file waar users gemaakt/geregistreerd/ingelogd/uitgelogd worden


// register functie: argumenten request, response 

export async function register(req: Request, res: Response) {
    if (!req.body.username || !req.body.password) { //als er geen username of wachtwoord gegeven is geeft hij http error 400 
        res.status(400).json({message: "A password and username are required!" })
    }
    else {
        const exists = await findUserbyUsername(req.body.username) //als er wel een username en password gegeven zijn gaat hij de username zoeken in de database
        if (exists) {
            res.status(409).json({ message: "Username is already taken" }) //als hij bestaat geeft hij http error 409 
        }
        else{
            const hashedPassword = await hashPassword(req.body.password) //hashed het wachtwoord 
            createUser(req.body.username, hashedPassword) //slaat de username & gehashde password op als nieuwe gebruiker in de database
            res.status(200).json({ message: "User created succesfully!"}) //http code 200 geeft aan dat hij succesvol een account gemaakt heeft.
        }
    }
}

// login functie zelfde argumenten als register
export async function login(req: Request, res: Response) {
    if (!req.body.username || !req.body.password) { 
        res.status(400).json({message: "You need to input both a username and password!"}) //zelfde check als bij register 
    }
    else {
        const exists = await findUserbyUsername(req.body.username)
        if (!exists) {                                                   //weer dezelfde check 
            res.status(401).json({message:"Invalid username or password!"})
        }
        else {
            const isMatch = await verifyPassword(req.body.password, exists.password_hash) //als het gehashde ingevulde wachtwoord hetzelfde is als het gehashde wachtwoord in de database 
            if (!isMatch) {
                res.status(401).json({message:"Invalid username or password!"}) //als het geen match is geeft hij error 401 let op hoe hij niet zegt "invalid password" maar "invalid username or password"
                                                                                // dat zorgt ervoor dat mensen die proberen in te breken niet kunnen bruteforcen omdat ze niet weten of er een account achter het wachtwoord zit.
            }
            else {
                req.session.userId = exists.id //als het wachtwoord klopt word de gebruiker ingelogd en hun session geset
                res.status(200).json({message: "You are SO logged in cuhh"}) // http code 200 
            }
        }
    }
}

export function logout(req: Request, res: Response) {
    req.session.destroy((err) => { //delete de user session
        if (err) {
            res.status(500).json({message:"Something went wrong!"}) //als er een error is geeft hij code 500
        }
        else{
            res.status(200).json({message:"Logged out succesfully!"}) //geen error dan code 200
        }
    })
}

