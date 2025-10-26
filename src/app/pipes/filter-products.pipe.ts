import { Pipe, PipeTransform } from '@angular/core';
import { Product } from '../product.model';

@Pipe({
  name: 'filterProducts'
  // pure:false
})
export class FilterProductsPipe implements PipeTransform {

  transform(value: Product[], ...args: any[]): Product[] {
    const typed : string = args[0];
    // console.log(args[0]);

    const filteredProducts = value.filter(product => {
      // console.log(product.name);
      return product.name.toLowerCase().includes(typed.toLowerCase());
    })
    return filteredProducts;
  }
}
