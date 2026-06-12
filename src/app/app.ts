import { Component } from '@angular/core';
<<<<<<< HEAD
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet],
=======
import { AppHeaderComponent } from './components/app-header/app-header';
import { RouterOutlet } from "@angular/router";
import { AppFooterComponent } from './components/app-footer/app-footer';

@Component({
  selector: 'aplicacion',
  imports: [AppHeaderComponent, AppFooterComponent, RouterOutlet],
>>>>>>> d011b46c453c848cea850b1281ed21960dc40341
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  title = 'ppw-angular-21';
<<<<<<< HEAD
}
=======
}
>>>>>>> d011b46c453c848cea850b1281ed21960dc40341
