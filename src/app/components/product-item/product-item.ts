import { Component, input, output } from '@angular/core';
import { ProductUpd } from '../../model/product.optimized.model';

@Component({
  selector: 'app-product-item',
  imports: [],
  templateUrl: './product-item.html',
  styleUrl: './product-item.css',
})
export class ProductItem {
  product = input.required<ProductUpd>();

  SaleButton = output<{productName: string, id: number}>();

  onSale(){
    this.SaleButton.emit({productName: this.product().productName, id: this.product().ID});
  }
} 
 