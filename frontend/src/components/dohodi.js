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
    }

    const result = await CustomHttp.request(config.host + '/dohodi', 'POST');
    if(result) {
        dohodi.forEach(item => {
            const dohodTitle = document.createElement('h2');
            const dohodElement = document.createElement('div');
            dohodElement.setAttribute('deposits', item.id);
            this.dohodTitle.appendChild(dohodTitle);
            this.dohodContent.appendChild(dohodElement);
        })
    }
}