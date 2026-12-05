const KEY = 'recent'
const MAX = 3

export function getRecent() : number[] {
    const raw = localStorage.getItem(KEY)
    if (!raw) return []
    return JSON.parse(raw)
}

export function addRecent(id: number){
    const saved = getRecent()
    const others = saved.filter(x => x !== id)
    const updated = [id, ...others]
    const limited = updated.slice(0, MAX)
    localStorage.setItem(KEY, JSON.stringify(limited))
}