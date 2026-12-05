import {create} from 'zustand'
import type {User} from '@supabase/supabase-js'

type UserState = {
    user: User | null
    loading: boolean
    setUser: (user:User | null) => void
}

const useUserStore = create<UserState>((set)=>({
    user: null,
    loading: true,
    setUser: (user) => set({user, loading:false})
}))
export default useUserStore