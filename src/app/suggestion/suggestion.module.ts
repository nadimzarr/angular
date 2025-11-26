import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SuggestionRoutingModule } from './suggestion-routing.module';
import { ListSuggestionComponent } from './list-suggestion/list-suggestion.component';
import { SuggestionDetailsComponent } from './suggestion-details/suggestion-details.component';



@NgModule({
  declarations: [
    ListSuggestionComponent,
    SuggestionDetailsComponent
  ],
  imports: [
    CommonModule,
    SuggestionRoutingModule
  ]
})
export class SuggestionModule { }
