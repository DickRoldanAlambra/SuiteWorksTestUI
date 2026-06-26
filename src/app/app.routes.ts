import { Routes } from '@angular/router';

import { EmployeeList } from './features/employees/employee-list/employee-list';

import { EmployeeForm } from './features/employees/employee-form/employee-form';

import { DepartmentList } from './features/departments/department-list/department-list';

import { DepartmentForm } from './features/departments/department-form/department-form';

import { PositionList } from './features/positions/position-list/position-list';

import { PositionForm } from './features/positions/position-form/position-form';

export const routes: Routes = [

  {
    path: '',
    redirectTo: 'employees',
    pathMatch: 'full'
  },

  // Employees
  {
    path: 'employees',
    component: EmployeeList
  },
  {
    path: 'employees/create',
    component: EmployeeForm
  },
  {
    path: 'employees/edit/:id',
    component: EmployeeForm
  },

  // Departments
  {
    path: 'departments',
    component: DepartmentList
  },
  {
    path: 'departments/create',
    component: DepartmentForm
  },
  {
    path: 'departments/edit/:id',
    component: DepartmentForm
  },

  // Positions
  {
    path: 'positions',
    component: PositionList    
  },
  {
    path: 'positions/create',
    component: PositionForm
  },
  {
    path: 'positions/edit/:id',
    component: PositionForm
  },

  {
    path: '**',
    redirectTo: 'employees'
  }

];