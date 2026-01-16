import { Injectable } from "@angular/core";
import { MatSnackBar, MatSnackBarConfig } from "@angular/material/snack-bar";

@Injectable({
    providedIn:'root'
})
export class snackBarService {

   private readonly matconfig:MatSnackBarConfig ={
    horizontalPosition:'left',
    verticalPosition:'top',
    duration:3000
}
    constructor( private _snackbar:MatSnackBar){


        
    }


    snackbar(msg:string){
this._snackbar.open(msg,'Close',this.matconfig)
    }



}