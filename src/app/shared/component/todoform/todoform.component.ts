import { Component, OnInit, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { UuidService } from '../../services/uuid.service';
import { Itodo } from '../../models/todo';
import { todoService } from '../../services/todo.service';
import { snackBarService } from '../../services/snackBar.service';

@Component({
  selector: 'app-todoform',
  templateUrl: './todoform.component.html',
  styleUrls: ['./todoform.component.scss']
})
export class TodoformComponent implements OnInit {
iseditmode!:boolean
editobj!:Itodo
  @ViewChild('todoform') todoform!: NgForm
  constructor(
    private _uuidService: UuidService,
    private _todoService: todoService,
    private  _snackbar:snackBarService
  ) { }

  ngOnInit(): void {
this._todoService.editTodo$
.subscribe(res=>{
  this.todoform.form.patchValue(res)
  this.editobj=res
  this.iseditmode=true
})

  }
  onadd() {
    if (this.todoform.valid) {
      let todoobj: Itodo = this.todoform.value;
      todoobj.todoId = this._uuidService.uuid()
      console.log(todoobj)


      this.todoform.reset()

      this._todoService.createtodo(todoobj)

      this._snackbar.snackbar('todo item added successfully!!')
    }


  }
  onupdate(){
if(this.todoform.valid){
  let updateobj:Itodo={
  ...this.todoform.value,
  todoId:this.editobj.todoId
  
}

///apicall
this._todoService.onupdate(updateobj)
.subscribe({
  next:res=>{
  console.log(res)
  this.todoform.reset()
  this.iseditmode=false
  this._snackbar.snackbar('todo item updated successfully!!')
  }
})
}

  }
}


