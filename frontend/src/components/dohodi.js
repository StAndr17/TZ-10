import {CustomHttp} from "../services/custom-http";
import config from "../../config/config";

export class Dohodi {
    constructor() {
        this.dohodi = [];
        this.dohodTitle = null;
        this.dohodContent = null;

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
            // dohodi.forEach(item => {
            //     const dohodTitle = document.createElement('h2');
            //     const dohodElement = document.createElement('div');
            //     dohodElement.setAttribute('deposits', item.id);
            //     this.dohodTitle.appendChild(dohodTitle);
            //     this.dohodContent.appendChild(dohodElement);
            // })
        }

        let addCategory = document.getElementById('add-category');
        addCategory.onclick = function (e) {
            location.href = "#/edit-category-dohodi.html"
        }
    }

}