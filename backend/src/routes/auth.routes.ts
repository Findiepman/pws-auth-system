import { Router } from "express"
import { register,login,logout } from "../controllers/auth.controller"
import { requireAuth } from "../middleware/requireAuth"

//routers file

const router = Router() //define de router

//als je bijv. naar localhost:3000/register gaat kom je bij de register scherm.

router.post("/register", register) //zie voorbeeld
router.post("/login", login) //hier dus bij de login page
router.get("/me", requireAuth, (req, res) => {
    res.status(200).json({ userId: req.session.userId})   //bij deze heeft hij auth nodig dus called hij requireauth() en als het status 200 is wordt zijn session vernieuwd.
})
router.post("/logout", logout) //logout pagina
export default router //export de router