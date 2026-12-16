import { Service } from '@angular/core';
import { Subject } from 'rxjs';

@Service()
export class Common {

    $onlogin: Subject<void> = new Subject<void>();
}
