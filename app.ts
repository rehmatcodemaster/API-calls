import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ProductService } from './services/product.service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  constructor( private productService: ProductService) {
     
  }
   productData:{
    id: number;
    name: string;
    price: number;
}[] | undefined;
  getProductData(){

    this.productData=this.productService.getProductData();
    console.log(this.productData);
  }

}

