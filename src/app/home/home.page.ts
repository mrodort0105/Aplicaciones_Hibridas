import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router'; // Necesario para el routerLink del engranaje
import { IonButton, IonButtons, IonIcon, IonHeader, IonToolbar, IonTitle, IonContent, IonRow, IonGrid, IonCol } from '@ionic/angular';
import { addIcons } from 'ionicons';
import { settingsOutline } from 'ionicons/icons'; // El icono de ajustes

import { CartaItemComponent } from '../components/carta-item/carta-item.component';

interface PokemonCard {
  id: number;
  nombre: string;
  tipo: string;
  precio: number;
  imagen: string;
  rareza: string;
  enOferta: boolean;
  fechaLanzamiento: string;
}

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: true,
  imports: [IonCol, IonGrid, IonRow, IonContent, IonTitle, IonToolbar, IonHeader, 
    CommonModule,
    RouterLink,
    IonButtons,
    IonButton,
    IonIcon,
    CartaItemComponent
]
})
export class HomePage {

  listaCartas: PokemonCard[] = [
    {
      id: 1,
      nombre: 'Charizard GX',
      tipo: 'Fuego',
      precio: 149.99,
      imagen: 'https://images.scrydex.com/pokemon/sm8b_ja-209/medium',
      rareza: 'Ultra Rara',
      enOferta: true,
      fechaLanzamiento: '2017-08-04'
    },
    {
      id: 2,
      nombre: 'Pikachu Illustrator',
      tipo: 'Eléctrico',
      precio: 89.50,
      imagen: 'https://images.scrydex.com/pokemon/miscp_ja-37/medium',
      rareza: 'Secret Rare',
      enOferta: false,
      fechaLanzamiento: '2020-11-20'
    },
    {
      id: 3,
      nombre: 'Venusaur VMAX',
      tipo: 'Planta',
      precio: 18.99,
      imagen: 'https://images.scrydex.com/pokemon/swshp-SWSH102/medium',
      rareza: 'Secret Rare',
      enOferta: false,
      fechaLanzamiento: '2020-11-20'
    },
    {
      id: 4,
      nombre: 'Blastoise Promotional',
      tipo: 'Agua',
      precio: 18.99,
      imagen: 'https://images.scrydex.com/pokemon/tcgp-PA-29/medium',
      rareza: 'Secret Rare',
      enOferta: false,
      fechaLanzamiento: '2020-11-20'
    },
    {
      id: 4,
      nombre: 'Victini Promotional',
      tipo: 'Agua',
      precio: 18.99,
      imagen: 'https://images.scrydex.com/pokemon/svp-208/medium',
      rareza: 'Secret Rare',
      enOferta: false,
      fechaLanzamiento: '2020-11-20'
    },
    
  ];

  constructor() {
    addIcons({ settingsOutline });
  }

}