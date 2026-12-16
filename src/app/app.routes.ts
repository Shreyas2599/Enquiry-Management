import { Routes } from '@angular/router';
import { NewEnquiry } from './components/new-enquiry/new-enquiry';
import { StatusMaster } from './components/status-master/status-master';
import { CategoryMaster } from './components/category-master/category-master';
import { EnquiryList } from './components/enquiry-list/enquiry-list';
import { Login } from './components/login/login';

export const routes: Routes = [
    {
        path: '',
        redirectTo: 'login ',
        pathMatch: 'full'
    },
    {
        path: 'home',
        component: NewEnquiry
    },
    {
        path: 'login',
        component: Login
    },
    {
        path: 'status',
        component: StatusMaster
    },
    {
        path: 'category',
        component: CategoryMaster
    },
    {
        path: 'enquiry-list',
        component: EnquiryList
    }
];
