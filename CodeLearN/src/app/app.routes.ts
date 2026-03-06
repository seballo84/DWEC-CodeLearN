import { Routes } from '@angular/router';
import { MainLayout } from './layout/main-layout/main-layout';
import { Home } from './features/public/home/home';
import { Register } from './features/auth/register/register';
import { Login } from './features/auth/login/login';
import { CursoDetalle } from './features/public/cursos/curso-detalle/curso-detalle';
import { AdminLayout } from './layout/admin-layout/admin-layout';

export const routes: Routes = [
  /** * GRUPO 1: RUTAS CON DISEÑO PÚBLICO (Navbar + Footer)   * El 'path' vacío indica que es el grupo base.  */
  {
    path: '',
    component: MainLayout,
    children: [
      {
        path: '',
        redirectTo: 'home',
        pathMatch: 'full',
      },
      {
        path: 'home',
        component: Home,
      },
      {
        path: 'cursos',
        loadComponent: () => import('./features/public/cursos/cursos').then((m) => m.Cursos), //  'loadComponent'  es la forma pro de cargar páginas solo cuando se visitan
      },
      {
        path: 'curso/:id',
        component: CursoDetalle,
        title: 'Detalle del Curso | CodeLearN',
      },
      {
        path: 'novedades',
        loadComponent: () =>
          import('./features/public/novedades/novedades').then((m) => m.Novedades),
      },
      {
        path: 'contacto',
        loadComponent: () => import('./features/public/contacto/contacto').then((m) => m.Contacto),
      },
      { path: 'faq', loadComponent: () => import('./features/public/faq/faq').then((m) => m.Faq) },
      {
        path: 'legal/aviso-legal',
        loadComponent: () =>
          import('./features/public/legal/aviso-legal/aviso-legal').then((m) => m.AvisoLegal),
      },
      {
        path: 'legal/privacidad',
        loadComponent: () =>
          import('./features/public/legal/privacidad/privacidad').then((m) => m.Privacidad),
      },
      {
        path: 'legal/cookies',
        loadComponent: () =>
          import('./features/public/legal/cookies/cookies').then((m) => m.Cookies),
      },
    ],
  },

  /**  * GRUPO 2: RUTAS LIMPIAS (Sin Navbar ni Footer)   * Estas rutas van directamente al router-outlet de app.component */
  {
    path: 'registro',
    component: Register,
  },
  {
    path: 'login',
    component: Login,
  },

  {
    path: 'admin',
    component: AdminLayout,
    children: [
      {
        path: '',
        redirectTo: 'dashboard',
        pathMatch: 'full',
      },
      {
        path: 'dashboard',
        loadComponent: () =>
          import('./features/admin/dashboard/dashboard').then((m) => m.Dashboard),
      },
      {
        path: 'cursos',
        loadComponent: () =>
          import('./features/admin/courses-management/courses-management').then(
            (m) => m.CoursesManagement,
          ),
      },
      {
        path: 'cursos/nuevo',
        loadComponent: () =>
          import('./features/admin/course-form/course-form').then((m) => m.CourseForm),
      },
      {
        path: 'cursos/editar/:id',
        loadComponent: () =>
          import('./features/admin/course-form/course-form').then((m) => m.CourseForm),
      },
      {
        path: 'papelera',
        loadComponent: () =>
          import('./features/admin/course-trash/course-trash').then((m) => m.CourseTrash),
      },
    ],
  },

  /**  * COMODÍN: Si el usuario escribe cualquier otra cosa, lo mandamos a home  */
  {
    path: '**',
    redirectTo: 'home',
  },
];
