export interface CreateNoteDto{
    title:string
    content:string
}
export interface UpdateNoteDto{
    title?:string
    content?:string
}
export interface noteFilter{
    page?:number
    limit?:number
    search?:string
    sort?:"asc"|"desc"
}