import {CustomHttp} from "../services/custom-http";
import config from "../../config/config";
import {Auth} from "../services/auth.js";


export class editCategoryDohodi {
    constructor() {
        this.dohodButton = document.getElementById('category-create');
        this.dohodRemoveButton = document.getElementById('remover');
        this.categoryInput = document.getElementById('category-button');


        this.dohodButton.onclick = function (e) {
            e.preventDefault();
            const dohodTitle = document.createElement('h2');
            const dohodElement = document.createElement('div');
            // dohodElement.setAttribute('deposits', item.id);
            const dohodButton = document.createElement('btn-primary');
            const dohodRemoveButton = document.createElement('btn-danger');
            this.dohodTitle.appendChild(dohodTitle);
            this.dohodContent.appendChild(dohodElement);
            this.dohodButton.appendChild(dohodButton);
        }

        this.dohodRemoveButton.onclick = function (e) {
            e.preventDefault();
            location.href = '#/dohodi';
        }

    }

    async createNewExpenseCategory() {
        const userInfo = Auth.getUserInfo();
        console.log('userInfo',userInfo);
        const result = await CustomHttp.request(config.host + '/categories/income', 'POST', {
            user_id: userInfo.value,
            title: this.categoryInput.value.trim(),
        })
        console.log('result',result);
        if (result) {
            this.createNewExpenseCategory().then();
            location.href = '#/dohodi';
            // dohodi.forEach(item => {
            //     const dohodTitle = document.createElement('h2');
            //     const dohodElement = document.createElement('div');
            //     dohodElement.setAttribute('deposits', item.id);
            //     const dohodButton = document.createElement( 'btn-primary');
            //     const dohodRemoveButton = document.createElement( 'btn-danger');
            //     this.dohodTitle.appendChild(dohodTitle);
            //     this.dohodContent.appendChild(dohodElement);
            //     this.dohodButton.appendChild(dohodButton);
            // })
        }
    }
}