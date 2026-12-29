import {Router} from './router.js';

class App {
    constructor () {
        this.router = new Router();
        window.addEventListener('DOMContentLoaded', this.handleRouteChanging.bind(this));
        window.addEventListener('popstate', this.handleRouteChanging.bind(this));

        document.getElementById('logout').onclick = function() {
            window.location.href = '/#/logout'
        }
    }

    handleRouteChanging() {
        this.router.openRoute();
    }
}

(new App());