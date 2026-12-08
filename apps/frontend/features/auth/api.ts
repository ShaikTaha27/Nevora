import {api} from '@/lib/api'

export const registerUser = (email:string, password:string) =>{
    return api.post('/auth/register',{ email,password})
} 

export const loginUser = (email:string, password:string) =>{
    return api.post('/auth/login', {email,password})
}