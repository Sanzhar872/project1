import { Component, signal,computed } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ProductItem } from '../product-item/product-item';
import { ProductUpd } from '../../model/product.optimized.model';
import { SoldProducts } from '../../model/product.sold.model';

@Component({
  selector: 'app-product-list',
  imports: [ProductItem, FormsModule],
  templateUrl: './product-list.html',
  styleUrl: './product-list.css',
})
export class ProductList {
  searchTerm = signal<string>('');

  filteredProducts = computed(()=>{
    const term = this.searchTerm().toLowerCase();
    return this.products().filter(product => product.productName.toLowerCase().includes(term) 
    ||
    product.description.toLowerCase().includes(term));
  }
  );

  products = signal<ProductUpd[]>([
    {
      productName: "Touareg", 
      description: "Параметры: 275/45/19 абсолютно новый! ", 
      ID: 1,
      image: 'assets/touareg.jpg',
      images: ['assets/touareg.jpg', 'assets/touareg.jpg', 'assets/touareg.jpg'],
      linkToCall: "+7 777 724 1010",
      price: 150000,
      count: 5
    },
    {
      productName: "AUDI r16", 
      description: "Параметры: 205/55/15 абсолютно новый! ", 
      ID: 2,
      image: 'assets/audiR16.jpg',
      images: ['assets/audiR16.jpg', 'assets/audiR16.jpg', 'assets/audiR16.jpg'],
      linkToCall: "+7 777 724 1010",
      price: 100000,
      count: 10
    },
    {
      productName: "Audi 'Ромашка'", 
      description: "Параметры: 195/65/15 абсолютно новый! ", 
      ID: 3,
      image: 'assets/audi.jpg',
      images: ['assets/audi.jpg', 'assets/audi.jpg', 'assets/audi.jpg'],
      linkToCall: "+7 777 724 1010",
      price: 120000,
      count: 10
    },
    {
      productName: "Hyuinday 'карина, авенсис'", 
      description: "Параметры: 195/60/15 абсолютно новый! ", 
      ID: 4,
      image: 'assets/karinaAvensis.jpg',
      images: ['assets/karinaAvensis.jpg', 'assets/karinaAvensis.jpg', 'assets/karinaAvensis.jpg'],
      linkToCall: "+7 777 724 1010",
      price: 80000,
      count: 10
    },
    {
      productName: "Mercedes 'Садор' ", 
      description: "Параметры: 225/55/16 абсолютно новый! ", 
      ID: 5,
      image: 'assets/mersSador.jpg',
      images: ['assets/mersSador.jpg', 'assets/mersSador.jpg', 'assets/mersSador.jpg'],
      linkToCall: "+7 777 724 1010",
      price: 130000,
      count: 10
    },
    {
      productName: "Volkswagen passat dolphin", 
      description: "Параметры: 195/60/15 абсолютно новый! ", 
      ID: 6,
      image: 'assets/Passat_dolphin.jpg',
      images: ['assets/Passat_dolphin.jpg', 'assets/Passat_dolphin.jpg', 'assets/Passat_dolphin.jpg'],
      linkToCall: "+7 777 724 1010",
      price: 80000,
      count: 10
    }
  ]);

  totalSales = signal<SoldProducts[]>([]);

  SalesHandler(event: {productName: string, id: number}){
    const currentProduct = this.products().find(product => product.ID === event.id);

    if (!currentProduct || currentProduct.count === 0) return;

    this.products.update(allProducts =>
      allProducts.map(item =>
        item.ID === event.id ? {...item, count: Math.max(0, item.count-1)} : item
      )
    );

    const newSale: SoldProducts = {
      productName: currentProduct.productName,
      ID: currentProduct.ID,
      cost: currentProduct.price,
      saleDate: new Date()
    }

    this.totalSales.update(history => [...history, newSale]);
  }

  totalRevenue = computed(() => {
    return this.totalSales().reduce((summ, sale) => summ += sale.cost, 0);
  })

  
  // .update возвращает новый allproducts(над которым мы делали махинаций)
  // .map проходимся по элементам массива
  //                     |  
  // if(item.ID === id) \|/ else  return item
  // count: Math.max(0, item.count - 1) возвращаем count - 1 или 0 если он негативное число
  // {...item, count} мы создаем новый объект (ID, image, ...) и добавляем туда (изменённый) count

}
