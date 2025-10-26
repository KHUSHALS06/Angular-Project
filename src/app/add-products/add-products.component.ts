import { Component, EventEmitter, Output } from '@angular/core';
import { Product } from '../product.model';
import { ProductService } from '../product.service';
import { FormBuilder, FormControl, FormGroup, NgForm, Validators } from '@angular/forms';
import { customValidator } from '../custom.vslidator';
@Component({
  selector: 'app-add-products',
  templateUrl: './add-products.component.html',
  styleUrls: ['./add-products.component.css'],
})

export class AddProductsComponent {


  productForm:FormGroup;
  constructor(private productService: ProductService , private fb:FormBuilder) {
    // this.productForm =new FormGroup({
    //   'name':new FormControl('',[Validators.required,Validators.minLength(5)]),
    //   'description':new FormControl(''),
    //   'price':new FormControl('',Validators.required)
    // });

    this.productForm=fb.group({
      'name':['',[Validators.required,Validators.minLength(5),customValidator()]],
      'description':[''],
      'price':['',[Validators.required]]
    })
  }

  ngOnChanges() {}
  submitted:boolean=false;
  newProduct: Product = {
    name: '',
    description: '',
    price: 0,
    img: '../../assets/images/Iphone.webp',
  };

 
  // @Output() productEmitter = new EventEmitter();
  // onSubmit(form:NgForm) {
  onSubmit() {
    // this.ProductService.prods.push(this.newProduct);
    // this.products.push(this.newProduct);
    // this.productEmitter.emit(this.newProduct);
    this.submitted=true;
    if(this.productForm.valid){
        this.productService.postData({...this.productForm.value,img: '../../assets/images/Iphone.webp'}).subscribe({
          next:() => {
            this.productService.productSubject.next(true);
          },
        });
        this.submitted =false;
        this.productForm.reset();

    }else{
      this.productForm.markAllAsTouched();
    }
  //   if(form.valid){
  //   this.productService.postData({...form.value,img: '../../assets/images/Iphone.webp'}).subscribe({
  //     next: () => {
  //       this.productService.productSubject.next(true);
  //     },
  //   });
  //   this.submitted=false; 
  //   form.reset();
  // }

    // this.newProduct = {
    //   name: '',
    //   description: '',
    //   price: 0,
    //   img: '../../assets/images/Iphone.webp',
    // };
  }
}
