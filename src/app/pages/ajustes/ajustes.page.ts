import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SettingsService } from '../../services/settings.service';
import { 
  IonContent, IonHeader, IonTitle, IonToolbar, 
  IonList, IonListHeader, IonItem, IonLabel, 
  IonToggle, IonButtons, IonBackButton 
} from '@ionic/angular';

@Component({
  selector: 'app-ajustes',
  templateUrl: './ajustes.page.html',
  styleUrls: ['./ajustes.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    IonContent, IonHeader, IonTitle, IonToolbar,  
    IonButtons, IonBackButton,  
    IonList, IonListHeader, IonItem, IonLabel, IonToggle  
  ]
})
export class AjustesPage implements OnInit {

  // Variable local para el estado del toggle
  isDarkModeActive: boolean = false;

  constructor(public settingsService: SettingsService) { }

  ngOnInit() {
    // Sincronizamos el estado inicial con el servicio
    this.isDarkModeActive = this.settingsService.isDarkMode();
  }

  onToggleChange(event: any) {
    const isChecked = event.detail.checked;
    this.settingsService.setDarkMode(isChecked);
    this.isDarkModeActive = isChecked;
  }
}