import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { RegistrationComponent } from './registration/registration.component';
import { LoginComponent } from './login/login.component';
import { AuthGuard } from './auth.guard';
import { MenuComponent } from './menu/menu/menu.component';
import { BasicDataEditorComponent } from './basic-data-editor/basic-data-editor.component';
import { ItemComponent } from './item/item.component';

const routes: Routes = [
  { path: "", redirectTo: "login", pathMatch: "full" },
  { path: "login", component: LoginComponent },
  { path: "registration", component: RegistrationComponent },
  { path: 'menu', component: MenuComponent  },// Itt alkalmazod a guardot , canActivate: [AuthGuard]
  { path: 'basicDataEditor/currency', component: BasicDataEditorComponent, data: {type : 'currency'}  },// Itt alkalmazod a guardot , canActivate: [AuthGuard]
  { path: 'basicDataEditor/category', component: BasicDataEditorComponent, data: {type : 'category'} },
  { path: 'basicDataEditor/unitOfquantity', component: BasicDataEditorComponent, data: {type : 'unitOfquantity'} },
  { path: 'item', component: ItemComponent }
];



@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
