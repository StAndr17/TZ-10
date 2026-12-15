import {Signup} from "./components/signup.js";
import {Login} from "./components/login.js";
import {Dohodi} from "./components/dohodi.js";
import {Rashodi} from "./components/rashodi.js";
import {categoryDohodi} from "./components/category-dohodi.js";
import {categoryRashodi} from "./components/category-rashodi.js";
import {editCategoryDohodi} from "./components/edit-category-dohodi.js";
import {editCategoryRashodi} from "./components/edit-category-rashodi.js";
import {editDohodiRashodi} from "./components/edit-dohodi-rashodi.js";
import {DohodiAndRashodi} from "./components/dohodi-and-rashodi.js";
import {CreateDohodiRashodi} from "./components/create-dohodi-rashodi.js";
import {Auth} from "./services/auth.js";
import {Main} from "./components/main.js";


export class Router {
    constructor() {
        this.contentElement = document.getElementById('content');
        this.stylesElement = document.getElementById('styles');
        this.titleElement = document.getElementById('page-title');
        this.profileElement = document.getElementById('profile');
        this.profileFullNameElement = document.getElementById('profile-full-name');
        this.sideBarElement = document.getElementById('sidebar');

        this.routes = [
            {
                route: '#/',
                title: 'Главная',
                template: './templates/main.html',
                styles: '/css/main.css',
                load: () => {
                    new Main();
                }
            },
            {
                route: '#/signup',
                title: 'Регистрация',
                template: './templates/signup.html',
                styles: '/css/login.css',
                load: () => {
                    new Signup('signup');
                }
            },
            {
                route: '#/login',
                title: 'Вход в систему',
                template: './templates/login.html',
                styles: '/css/login.css',
                load: () => {
                    new Login('login');
                }
            },
            {
                route: '#/dohodi',
                title: 'Доходы',
                template: './templates/dohodi.html',
                styles: '/css/dohodi.css',
                load: () => {
                    new Dohodi();
                }
            },
            {
                route: '#/rashodi',
                title: 'Расходы',
                template: './templates/rashodi.html',
                styles: '/css/dohodi.css',
                load: () => {
                    new Rashodi();
                }
            },
            {
                route: '#/categoryDohodi',
                title: 'Категории доходов',
                template: './templates/category-dohodi.html',
                styles: '/css/category-dohodi.css',
                load: () => {
                    new categoryDohodi();
                }
            },
            {
                route: '#/categoryRashodi',
                title: 'Категории расходов',
                template: 'templates/category-rashodi.html',
                styles: '/css/category-dohodi.css',
                load: () => {
                    new categoryRashodi();
                }
            },
            {
                route: '#/editCategoryDohodi',
                title: 'Редактировать категорию доходов',
                template: './templates/edit-category-dohodi.html',
                styles: '/css/category-dohodi.css',
                load: () => {
                    new editCategoryDohodi();
                }
            },
            {
                route: '#/editCategoryRashodi',
                title: 'Редактировать категорию расходов',
                template: './templates/edit-category-rashodi.html',
                styles: '/css/category-dohodi.css',
                load: () => {
                    new editCategoryRashodi();
                }
            },
            {
                route: '#/editDohodiRashodi',
                title: 'Редактировать категорию доходов/расходов',
                template: './templates/edit-dohodi-rashodi.html',
                styles: '/css/category-dohodi.css',
                load: () => {
                    new editDohodiRashodi();
                }
            },
            {
                route: '#/dohodiAndRashodi',
                title: 'Доходы и расходы',
                template: './templates/dohodi-and-rashodi.html',
                styles: '/css/dohodi-and-rashodi.css',
                load: () => {
                    new DohodiAndRashodi();
                }
            },
            {
                route: '#/createDohodiAndRashodi',
                title: 'Создание доходов и расходов',
                template: './templates/create-dohodi-rashodi.html',
                styles: '/css/category-dohodi.css',
                load: () => {
                    new CreateDohodiRashodi();
                }
            },
        ]
    }

    async loadTemplate(newRoute, showSidebar) {
        this.sideBarElement.classList.toggle('d-none', !showSidebar);
        this.sideBarElement.classList.toggle('d-flex', showSidebar);

        this.contentElement.innerHTML =
            await fetch(newRoute.template).then(response => response.text());
        this.stylesElement.setAttribute('href', newRoute.styles);
        this.titleElement.innerText = newRoute.title;

        newRoute.load()
    }

    async openRoute() {
        const urlRoute = window.location.hash.split('?')[0];
        const userInfo = Auth.getUserInfo();
        const accessToken = localStorage.getItem(Auth.accessTokenKey);
        const isLogIn = userInfo && accessToken ? true : false;

        if (urlRoute === '#/logout') {
            await Auth.logout();
            window.location.href = '#/';
            return;
        }

        const newRoute = this.routes.find(item => {
            return item.route === urlRoute;
        });

        if (!newRoute) {
            window.location.href = '#/';
            return;
        }

        if (!isLogIn) {
            if (newRoute.route === '#/login' || newRoute.route === '#/signup') {
                this.loadTemplate(newRoute, false)
            } else {
                window.location.href = '#/login';
            }
        } else {
            if (newRoute.route === '#/login' || newRoute.route === '#/signup') {
                window.location.href = '#/';
                return;
            }
           await this.loadTemplate(newRoute, true)
        }

    }
}