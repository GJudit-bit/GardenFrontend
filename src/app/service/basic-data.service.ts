import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { BasicData } from '../model/basic-data';
import { catchError } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class BasicDataService {
   getAllCurrencyUrl = 'http://localhost:8080/garden/findAllCurrencies';
   addCurrencyUrl='http://localhost:8080/garden/addCurrency';
   deleteCurrencyByIdUrl='http://localhost:8080/garden/deleteCurrency/';

   getAllCategoryUrl = 'http://localhost:8080/garden/findAllCategory';
   addCategoryUrl='http://localhost:8080/garden/addCategory';
    deleteCategoryByIdUrl='http://localhost:8080/garden/deleteCategory/';

   getAllUnitOfQuantityUrl = 'http://localhost:8080/garden/findAllUnitOfQuantities  ';
   addUnitOfQuantityUrl='http://localhost:8080/garden/addUnitOfQuantity';
   deleteUnitOfQuantityByIdUrl='http://localhost:8080/garden/deleteUnitOfQuantity/';

   basicData: BasicData | undefined;

  constructor(private http: HttpClient) { }

  getAllCurrency():Observable<BasicData[]> {
    console.log("findallcurrency");
     return this.http.get<BasicData[]>(this.getAllCurrencyUrl);
    }

  getAllCategory():Observable<BasicData[]> {
    return this.http.get<BasicData[]>(this.getAllCategoryUrl);
  }

  getAllUnitOfQuantity():Observable<BasicData[]> {
    return this.http.get<BasicData[]>(this.getAllUnitOfQuantityUrl);
  }

  addCurrency(data:BasicData):Observable<BasicData>{
   // console.log("addcurrency");
   // console.log(data);
    return this.http.post<BasicData>(this.addCurrencyUrl,data);
  }

  addCategory(data:BasicData):Observable<BasicData>{
    return this.http.post<BasicData>(this.addCategoryUrl,data);
  }

   addUnitOfQuantity(data:BasicData):Observable<BasicData>{
    return this.http.post<BasicData>(this.addUnitOfQuantityUrl,data);
  }

  deleteCurrencyById(id:number){
    return this.http.post(this.deleteCurrencyByIdUrl+id,null);
  }

  deleteCategoryById(id:number){
    return this.http.post(this.deleteCategoryByIdUrl+id,null);
  }

   deleteUnitOfQuantityById(id:number){
    return this.http.post(this.deleteUnitOfQuantityByIdUrl+id,null);
  }
}




