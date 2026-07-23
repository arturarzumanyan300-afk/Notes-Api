import { Request,Response,NextFunction } from "express"
import { AuthRequest } from "../types/auth.types"
import * as noteService from "./note.service"

export const createNote=async(req:AuthRequest,res:Response,next:NextFunction)=>{
    try{
        const result=await noteService.createNote(req.body,req.user!.id)
        return res.status(201).json(result)
    }catch(err){
        next(err)
    }
}
export const getAllNote=async(req:AuthRequest,res:Response,next:NextFunction)=>{
    try{
        const result=await noteService.getAllNotes(req.user!.id,req.query)
        return res.json(result)
    }catch(err){
        next(err)
    }
}
export const getNoteById=async(req:AuthRequest,res:Response,next:NextFunction)=>{
    try{
        const result=await noteService.getNoteById(Number(req.params.id),req.user!.id)
        return res.json(result)
    }catch(err){
        next(err)
    }
}
export const updateNote=async(req:AuthRequest,res:Response,next:NextFunction)=>{
    try{
        const result=await noteService.updateNote(Number(req.params.id),req.body,req.user!.id)
        return res.json(result)
    }catch(err){
        next(err)
    }
}
export const deleteNote=async(req:AuthRequest,res:Response,next:NextFunction)=>{
    try{
        const result=await noteService.deleteNote(Number(req.params.id),req.user!.id)
        return res.json({message:"Deleted"})
    }catch(err){
        next(err)
    }
}