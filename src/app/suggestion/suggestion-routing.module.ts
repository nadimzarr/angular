import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Routes } from '@angular/router';
import { ListSuggestionComponent } from './list-suggestion/list-suggestion.component';



const routes: Routes = [
  { path: '', component: ListSuggestionComponent }  // path vide car module lazy loadé
];

@NgModule({
  declarations: [],
   imports: [
    RouterModule.forChild(routes)
  ],
  exports: [RouterModule]
})
export class SuggestionRoutingModule { }
