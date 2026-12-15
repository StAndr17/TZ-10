import {CustomHttp} from "../services/custom-http";
import config from "../../config/config";
import Dohodi from "../frontend/src/components/dohodi.js"

export class editCategoryDohodi extends Dohodi {
    constructor(dohodi, dohodTitle,dohodContent) {
        super(dohodTitle,dohodContent) {
            this.dohodButton = null;
            this.dohodRemoveButton = null;

            this.createNewExpenseCategory();
        }
    }

    async createNewExpenseCategory() {
        const result = await CustomHttp.request(config.host + '/:id', 'POST');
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
            router.post;
        }

        this.dohodRemoveButton.onclick = function(e) {
            router.remove();
        }
    }
}