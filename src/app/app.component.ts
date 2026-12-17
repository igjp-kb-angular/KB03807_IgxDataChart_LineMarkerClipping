import { Component } from '@angular/core';

import { IgxCategoryXAxisComponent } from 'igniteui-angular-charts';
import { IgxNumericYAxisComponent } from 'igniteui-angular-charts';
import { IgxLineSeriesComponent } from 'igniteui-angular-charts';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title = 'kb3807-app1';

  public data = [
    { "CountryName": "CHN", "Pop1995": 1216, "Pop2005": 1297, "Pop2015": 1361, "Pop2025": 1394 },
    { "CountryName": "IND", "Pop1995": 920, "Pop2005": 1090, "Pop2015": 1251, "Pop2025": 1396 },
    { "CountryName": "USA", "Pop1995": 266, "Pop2005": 295, "Pop2015": 322, "Pop2025": 351 },
    { "CountryName": "IDN", "Pop1995": 197, "Pop2005": 229, "Pop2015": 256, "Pop2025": 277 },
    { "CountryName": "BRA", "Pop1995": 161, "Pop2005": 186, "Pop2015": 204, "Pop2025": 218 },
  ];

  constructor(){}
}
