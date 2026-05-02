const AVAILABLE_CHARACTERS =
    "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789"


export const generateRandomId = (length = 8) => {
    let id = ""
    for (let i = 0; i < length; i++) {
        const idx = Math.floor(Math.random() * AVAILABLE_CHARACTERS.length)
        id += AVAILABLE_CHARACTERS[idx]
    }
    return id
}
