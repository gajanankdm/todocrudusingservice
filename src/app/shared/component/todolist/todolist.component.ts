import { Component, OnInit } from '@angular/core';
import { todoService } from '../../services/todo.service';
import { Itodo } from '../../models/todo';

@Component({
  selector: 'app-todolist',
  templateUrl: './todolist.component.html',
  styleUrls: ['./todolist.component.scss']
})
export class TodolistComponent implements OnInit {
todoArr:Array<Itodo>=[]
  constructor(
    private _todoService:todoService
  ) { }

  ngOnInit(): void {
    this.todoArr=this._todoService.fetchalldata()
  }
  onremove(id:string){
 
    this._todoService.removetodo(id)

  }
  onedit(editobj:Itodo){

    this._todoService.editTodo$.next(editobj)

  }
trackByTodoId(index: number, todo: Itodo) {
  return todo.todoId; // UNIQUE ID
}

}
