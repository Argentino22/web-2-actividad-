import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
 nombre:string=`Macho Ruiz`;
  edad:number=31;
  ciudad:string= `Piedra del Aguila`;
  activo:boolean= false;
 toggle():void{
 this.activo=!this.activo;
 }
     
destacado: boolean = false;
toggledestacado(): void {
this.destacado = !this.destacado;
}}
