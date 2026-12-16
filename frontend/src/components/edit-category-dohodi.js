import {CustomHttp} from "../services/custom-http";
import config from "../../config/config";


export class editCategoryDohodi  {
    constructor() {
            this.dohodButton = null;
            this.dohodRemoveButton = null;

            this.createNewExpenseCategory();
    }

    async createNewExpenseCategory() {
        const result = await CustomHttp.request(config.host + '/categories/income', 'POST' {
            id: category.id,
            title: category.title,
        })
        if(result) {
            dohodi.forEach(item => {
                const dohodTitle = document.createElement('h2');
                const dohodElement = document.createElement('div');
                dohodElement.setAttribute('deposits', item.id);
                const dohodButton = document.createElement( 'btn-primary');
                const dohodRemoveButton = document.createElement( 'btn-danger');
                this.dohodTitle.appendChild(dohodTitle);
                this.dohodContent.appendChild(dohodElement);
                this.dohodButton.appendChild(dohodButton);
            })
        }

        this.dohodButton.onclick = function(e) {

        }

        this.dohodRemoveButton.onclick = function(e) {
            location.href = '#/dohodi';
        }
    }
}