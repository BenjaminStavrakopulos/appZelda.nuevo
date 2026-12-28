import { Component, OnInit } from '@angular/core';
import { CompendiumApiService } from 'src/app/services/compendium-api.service';
import { LoadingController, ToastController } from '@ionic/angular';

@Component({
  selector: 'app-boss',
  templateUrl: './boss.page.html',
  styleUrls: ['./boss.page.scss'],
})
export class BossPage implements OnInit {
  loading: any;
  bosses: any[] = []; 
  isLoading: boolean = true; 

  constructor(
    private compendiumApi: CompendiumApiService,
    private loadingController: LoadingController,
    private toastController: ToastController
  ) {}

  ngOnInit() {
    this.loadBosses(); 
  }

  async loadBosses() {
    this.loading = await this.loadingController.create({
      message: 'Cargando monstruos...',
    });
    await this.loading.present();

    this.compendiumApi.getCategoryData('monsters').subscribe(
      async (response) => {
        this.bosses = response.data; 
        this.isLoading = false; 
        await this.loading.dismiss(); 
      },
      async (error) => {
        console.error('Error al cargar los bosses:', error);
        this.isLoading = false; 
        await this.loading.dismiss(); 
        this.presentToast('Error al cargar los bosses. Verifica tu conexión.', 'top', 3000); 
      }
    );
  }

  async presentToast(message: string, position: 'top' | 'middle' | 'bottom', duration: number) {
    const toast = await this.toastController.create({
      message,
      duration,
      position,
    });
    await toast.present();
  }
}
