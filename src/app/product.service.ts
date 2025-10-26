import { Injectable, signal } from '@angular/core';
import { Product } from './product.model';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Subject } from 'rxjs';
import { CardsComponent } from './cards/cards.component';
import { Route } from '@angular/router';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  productSubject = new Subject();
  cardCountSubject=signal(0);
// prods : Product[] = [
// {
//   name: "I PhONe 15 pro",
//   description : "This is a very costly phone",
//   price : 90000,
//   img: "../../assets/images/Iphone.webp"
// },
// {
//   name: "ReDmi nOte 13 pro plus",
//   description : "This is a very cheap phone",
//   price : 34000,
//   img: "../../assets/images/Redmi.jpeg"
// },
// {
//   name: "SamsUng S24 UlTra",
//   description : "This is a very costly phone",
//   price : 120000,
//   img: "../../assets/images/Samsung.avif"
// }
// ]

  constructor(private http: HttpClient) {}
    API_URL = environment.apiUrl +'/products/';


    // All products
    getData(){
      return this.http.get(this.API_URL);
    }

    // New Products
    postData(productData: Product){
      return this.http.post(this.API_URL, productData);
    }

    // Delete
    deleteData(id: string){
      return this.http.delete(this.API_URL+id)
      }

      //Single Product
      getSingleData(id: String){
        return this.http.get(this.API_URL+id)
      }
     
  }
