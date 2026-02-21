import { Component, inject } from '@angular/core'; // <-- Agregamos inject
import { toSignal } from '@angular/core/rxjs-interop';
import { ProductsService } from '../../services/product.service'; // Revisa que diga 'services'
import { ProductCardComponent } from '../product-card/product-card.component';

@Component({
  selector: 'app-catalogo',
  standalone: true,
  imports: [ProductCardComponent],
  templateUrl: './catalogo.component.html',
  styleUrls: ['./catalogo.component.css'],
})
export class CatalogoComponent {
  // Inyectamos el servicio primero
  private productsService = inject(ProductsService);

  // Ahora sí podemos usarlo para crear el Signal
  products = toSignal(this.productsService.getAll(), { initialValue: [] });
}