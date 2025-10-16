import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { EquipmentPage } from './equipment.page';
import { EquipmentRoutingModule } from './equipment-routing.module';

@NgModule({
  declarations: [EquipmentPage],
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    EquipmentRoutingModule
  ],
})
export class EquipmentModule {}
