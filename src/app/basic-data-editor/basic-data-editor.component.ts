import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { FormControl, FormGroup, FormGroupDirective, Validators } from '@angular/forms';
import { BasicData } from '../model/basic-data';
import { BasicDataService } from '../service/basic-data.service';

@Component({
  selector: 'app-basic-data-editor',
  standalone: false,
  templateUrl: './basic-data-editor.component.html',
  styleUrl: './basic-data-editor.component.css'
})

export class BasicDataEditorComponent implements OnInit{
title = 'garden';
type ='';
datas: BasicData[] = [];
data: BasicData | null =null;
id?: number;
buttonDisabled: boolean =true;


constructor(private activatedRoute: ActivatedRoute, private basicDataService : BasicDataService) {
  this.activatedRoute.data.subscribe(
    v => this.type=v['type']
  );
}

ngOnInit(): void {
  this.refreshTable();
}

form : FormGroup = new FormGroup({
  name: new FormControl('', [Validators.required] )
});

get name(){ return this.form.get('name')};


submit(basicDataForm : FormGroupDirective) : void {
  if(basicDataForm.valid){
    const formValue=basicDataForm.value;
    //   console.log("name: "+formValue.name);
    this.data = {"name": formValue.name};
    switch(this.type){
      case 'currency':
        this.basicDataService.addCurrency(this.data as BasicData).subscribe();
      break;
      case 'category':
        this.basicDataService.addCategory(this.data as BasicData).subscribe();
      break;
      case 'unitOfquantity':
         this.basicDataService.addUnitOfQuantity(this.data as BasicData).subscribe();
      break;
    }

    this.refreshTable();
  }
}

deleteItem(){
  switch(this.type){
      case 'currency':
       this.basicDataService.deleteCurrencyById(this.id as number);
      break;
      case 'category':
       this.basicDataService.deleteCategoryById(this.id as number);
      break;
      case 'unitOfquantity':
         this.basicDataService.deleteUnitOfQuantityById(this.id as number);
      break;
    }

  this.refreshTable();
}

setClickedRow(Id:number | undefined, Name:string){
//  console.log("Selected item Id: ", Id);
//  console.log("Selected item name: ", Name);
  this.id=Id;
  this.form.get('name')?.setValue(Name);
  this.buttonDisabled=true;
}

refreshTable(){
  switch(this.type){
      case 'currency':
         this.basicDataService.getAllCurrency().subscribe(res =>{this.datas=res});
      break;
      case 'categoy':
         this.basicDataService.getAllCategory().subscribe(res =>{this.datas=res});
      break;
      case 'unitOfquantity':
         this.basicDataService.getAllUnitOfQuantity().subscribe(res =>{this.datas=res});
      break;
    }

}

}
