import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, FormGroupDirective, Validators } from '@angular/forms';
import { BasicData } from '../model/basic-data';
import { BasicDataService } from '../service/basic-data.service';
import { ItemService } from '../service/item.service';
import { Item } from '../model/item';


@Component({
  selector: 'app-item',
  standalone: false,
  templateUrl: './item.component.html',
  styleUrl: './item.component.css'
})
export class ItemComponent implements OnInit {

categoryList: BasicData[] = [];
unitOfQuantityList: BasicData[] = [];
item: Item | null =null;
datas: Item[] = [];
buttonDisabled: boolean =true;

  constructor(private basicDataService : BasicDataService, private itemService: ItemService) {} //private loginService: LoginService

  title = 'garden';
   form : FormGroup = new FormGroup({
    name: new FormControl('',
      [Validators.required, Validators.minLength(8),
        Validators.maxLength(30)
      ]
    ),
   category: new FormControl('', Validators.required),
   unitOfQuantity: new FormControl('', Validators.required)
  });



  get name(){ return this.form.get('name')};
  get category() { return this.form.get('category')}
  get unitOfQuantity() { return this.form.get('unitOfQuantity')}

  ngOnInit(): void {
  this.loadData();
}

submit(signupForm : FormGroupDirective) : void {
  if(signupForm.valid){
    const formValue=signupForm.value;
    console.log("name: "+formValue.name);
    console.log("category: "+formValue.category);
    console.log("unitOfQuantity: "+formValue.unitOfQuantity);
    this.item = {"name": formValue.name,
      "category": formValue.category,
      "unitOfQuantity": formValue.unitOfQuantity
    };
    this.itemService.addItem(this.item as Item).subscribe();
    this.refreshTable();
  }
}

deleteItem(){
  this.itemService.deleteItemById(this.item?.id as number);
  this.refreshTable();
}

loadData(){
  this.basicDataService.getAllCategory().subscribe(res =>{this.categoryList=res});
  this.basicDataService.getAllUnitOfQuantity().subscribe(res =>{this.unitOfQuantityList=res});
}

refreshTable(){
this.itemService.getAllItem().subscribe(res =>{this.datas=res});
}

setClickedRow(selectedItem:Item){
//  console.log("Selected item Id: ", Id);
//  console.log("Selected item name: ", Name);
  this.item=selectedItem;
  this.buttonDisabled=true;
}


}

