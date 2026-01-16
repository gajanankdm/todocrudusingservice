import { Injectable } from "@angular/core";
import { Itodo } from "../models/todo";
import { MatSnackBar } from "@angular/material/snack-bar";
import { snackBarService } from "./snackBar.service";
import { Observable,of,Subject } from "rxjs";


@Injectable({
    providedIn:'root'
})
export class todoService{

    constructor(
        private _snackbar:MatSnackBar,
        private _snackbarService:snackBarService
    ){

    }

todoArr:Array<Itodo>=[
    {
    todoItem:'js',
    todoId:"1"
},
    {
    todoItem:'ts',
    todoId:"2"
},
    {
    todoItem:'ng',
    todoId:"3"
},
    {
    todoItem:'rxjs',
    todoId:"4"
},
]

editTodo$:Subject<Itodo>=new Subject()


fetchalldata(){
    //apicall to fetch data
    return this.todoArr;
}

createtodo(todoobj:Itodo){
    //apicallapost
    this.todoArr.push(todoobj)
}
removetodo(id:string){

    //remove
let getindex=this.todoArr.findIndex(todo=>todo.todoId===id)
this.todoArr.splice(getindex,1)

this._snackbarService.snackbar(`todo item deleted successfully`)

}
onupdate(todo:Itodo):Observable<Itodo>{
    let getindex=this.todoArr.findIndex(todo1=>todo1.todoId===todo.todoId)
    this.todoArr[getindex]=todo

    return of(todo)
}

}