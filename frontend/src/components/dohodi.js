import {CustomHttp} from "../services/custom-http";
import config from "../../config/config";

export class Dohodi {
    constructor() {
        this.dohodi = [];

        this.removeButton = document.getElementById('remove');
        this.block = document.getElementsByClassName('block');

        this.removeButton.onclick = function (e) {
            this.block.classList.remove('block');
        }

        this.loadAllCategories().then();
    }

    async loadAllCategories() {
        const result = await CustomHttp.request(config.host + '/categories/income', 'GET');
        if(result) {
            console.log('result', result);
            let categories = result;
            result.forEach(item => {
                const dohodMainElement = document.createElement('div');
                dohodMainElement.className = 'col-12 col-md-6 col-lg-4';

                const dohodInnerElement = document.createElement('div');
                dohodInnerElement.className = 'block border rounded dohodi-option-text pt-3 ps-4 pb-5 pe-3';

                const dohodTitle = document.createElement('h2');
                dohodTitle.textContent = item.result;

                const dohodButtonElement = document.createElement('div');

                const dohodButton = document.createElement('button');
                dohodButton.className = 'btn-success';
                dohodButton.innerText = 'Редактировать';
                const dohodRemoveButton = document.createElement('button');
                dohodRemoveButton.className = 'btn-danger';
                dohodRemoveButton.innerText = 'Удалить';

                dohodButtonElement.appendChild(dohodButton);
                dohodButtonElement.appendChild(dohodRemoveButton);
                dohodInnerElement.appendChild(dohodTitle);
                dohodInnerElement.appendChild(dohodButtonElement);
                dohodMainElement.appendChild(dohodInnerElement);
                // dohodInnerElement.appendChild(dohodInnerElement);
                // dohodButtonElement.appendChild(dohodButtonElement);
                // dohodButton.appendChild(dohodButton);
                // dohodRemoveButton.appendChild(dohodRemoveButton);
            })
        }

        let addCategory = document.getElementById('add-category');
        addCategory.onclick = function (e) {
            location.href = "#/editCategoryDohodi"
        }
    }

}