import {CustomHttp} from "../services/custom-http";
import config from "../../config/config";

export class Dohodi {
    constructor() {
        this.dohodi = [];

        this.removeButton = document.getElementById('remove');
        this.block = document.getElementsByClassName('block');
        this.categoryContainer = document.getElementById('category-container');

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
                dohodTitle.textContent = item.title;

                const dohodButtonElement = document.createElement('div');
                dohodButtonElement.className = 'd-flex gap-3'

                const dohodButton = document.createElement('button');
                dohodButton.className = 'btn btn-success';
                dohodButton.innerText = 'Редактировать';
                const dohodRemoveButton = document.createElement('button');
                dohodRemoveButton.className = 'btn btn-danger';
                dohodRemoveButton.innerText = 'Удалить';
                dohodRemoveButton.id = 'delete-button';

                dohodButtonElement.appendChild(dohodButton);
                dohodButtonElement.appendChild(dohodRemoveButton);
                dohodInnerElement.appendChild(dohodTitle);
                dohodInnerElement.appendChild(dohodButtonElement);
                dohodMainElement.appendChild(dohodInnerElement);
                this.categoryContainer.appendChild(dohodMainElement);
            })
        }

        let addCategory = document.getElementById('add-category');
        addCategory.onclick = function (e) {
            location.href = "#/editCategoryDohodi"
        }
    }

    async deleteCategory(){
        const deleteCategory = await CustomHttp.request(config.host + '/categories/income', 'DELETE');

        dohodRemoveButton.id.onclick = function(e) {
            dohodMainElement.className.remove('col-12 col-md-6 col-lg-4');
            dohodInnerElement.className.remove('block border rounded dohodi-option-text pt-3 ps-4 pb-5 pe-3');
            dohodInnerElement.className.remove('block border rounded dohodi-option-text pt-3 ps-4 pb-5 pe-3');
            dohodTitle.remove('h2');
            dohodButton.className.remove('btn btn-success');
            dohodRemoveButton.className.remove('btn btn-danger');
        }
    }

}