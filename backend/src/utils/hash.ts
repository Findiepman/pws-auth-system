import bcrypt from 'bcrypt';
const saltRounds = 10 //hoeveel hash iterations er zijn dus deze is 2^10 = 1024 iterations 

//hash password function
export async function hashPassword(password: string) {
    const hash = await bcrypt.hash(password, saltRounds); //hash het wachtwoord met de bcrypt library en pass de geunhashde wachtwoord en salt rounds in de function
    return hash //return het gehashde wachtwoord
}
//compare wachtwoord
export async function verifyPassword(plaintextPassword: string, hashedPassword: string) {
    const isMatch = await bcrypt.compare(plaintextPassword, hashedPassword); //vergelijk het gehashde wachtwoord met de ingevoerde ongehashde wachtwoord
    return isMatch //return of het een match is (true/false)
}