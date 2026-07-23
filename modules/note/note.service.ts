import { prisma } from "../config/prisma";
import { CreateNoteDto, noteFilter, UpdateNoteDto } from "../types/note.types";
import { AppError } from "../utils/error";

export const createNote=async(data:CreateNoteDto,userId:number)=>{
    const result=await prisma.note.create({data:{...data,userId:userId}})
    return result
}
export const getAllNotes=async(userId:number,filter:noteFilter)=>{
    const page=Number(filter?.page)||1
    const limit=Number(filter?.limit)||10
    const skip=(page-1)*limit
    const result=await prisma.note.findMany({
        where:{userId},skip,take:limit,orderBy:{createdAt:"desc"}
    })
    return result
}
export const getNoteById=async(id:number,userId:number)=>{
    const result=await prisma.note.findFirst({where:{id,userId}})
    return result
}
export const updateNote=async(id:number,data:UpdateNoteDto,userId:number)=>{
    const note=await prisma.note.findUnique({where:{id}})
    if(!note||note.userId!==userId){throw new AppError("note not found",404)}
    const result=await prisma.note.update({where:{id},data:{...data}})
    return result
}
export const deleteNote=async(id:number,userId:number)=>{
    const note=await prisma.note.findUnique({where:{id}})
    if(!note || note.userId!==userId){throw new AppError("note not found",404)}
    const result=await prisma.note.delete({where:{id}})
    return result
}