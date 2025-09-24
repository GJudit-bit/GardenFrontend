import { BasicData } from "./basic-data"

export class Item {
  id?: number
  name: string=''
  category:BasicData= {id:0, name:''}
  unitOfQuantity: BasicData= {id:0, name:''}
}
