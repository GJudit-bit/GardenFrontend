import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Item } from '../model/item';

@Injectable({
  providedIn: 'root'
})
export class ItemService {

   getAllItemUrl = 'http://localhost:8080/garden/findAllItem';
   addItemUrl='http://localhost:8080/garden/addItem';
   deleteItemByIdUrl='http://localhost:8080/garden/deleteItem/';

   item: Item | undefined;

  constructor(private http: HttpClient) {
      }

       getAllItem():Observable<Item[]> {
        console.log("findallitem");
         return this.http.get<Item[]>(this.getAllItemUrl);
        }

         addItem(data:Item):Observable<Item>{
           // console.log("addcurrency");
           // console.log(data);
            return this.http.post<Item>(this.addItemUrl,data);
          }

           deleteItemById(id:number){
    return this.http.post(this.deleteItemByIdUrl+id,null);
  }
}
