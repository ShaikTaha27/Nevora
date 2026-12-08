import {api} from '@/lib/api'

export function getWorkflows() {
    return api.get('/workflows')
}

export function createWorkflow(name:string) {
    return api.post('/workflows',{name})
}