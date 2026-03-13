const map = new Map()

class SessionManager{
    newSession(hash, expiresAt) {
        map.set(hash, expiresAt)
    }
}