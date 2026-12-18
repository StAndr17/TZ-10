import {CustomHttp} from "../services/custom-http";
import config from "../../config/config";
import {Auth} from "../services/auth.js";


export class editCategoryDohodi {
    constructor() {
        this.dohodButton = document.getElementById('category-create');
        this.dohodRemoveButton = document.getElementById('remover');
        this.categoryInput = document.getElementById('category-input');

        let that = this;

        let nullError = document.getElementById('null-error');
        nullError.classList.remove('input-error-text');
        nullError.textContent = ''
        nullError.parentElement.classList.remove('input-group-error');

        this.dohodButton.onclick = function (e) {
            e.preventDefault();
            let categoryInput = document.getElementById('category-input');
            if (!categoryInput.value.trim()) {
                nullError.textContent = 'Поле пустое';
                nullError.classList.add('input-error-text');
                nullError.parentElement.classList.add('input-group-error');
            } else {
                nullError.classList.remove('input-error-text');
                nullError.textContent = ''
                nullError.parentElement.classList.remove('input-group-error');
                that.createNewExpenseCategory().then();
            }
        }

        this.dohodRemoveButton.onclick = function (e) {
            e.preventDefault();
            location.href = '#/dohodi';
        }
    }

    async createNewExpenseCategory() {
        const userInfo = Auth.getUserInfo();
        console.log('userInfo', userInfo);

        try {
            const result = await CustomHttp.request(config.host + '/categories/income', 'POST', {
                user_id: userInfo.value,
                title: this.categoryInput.value.trim(),
            })
            if (result) {
                // const dohodElement = document.createElement('div');
                //
                // const dohodButton = document.createElement('button');
                // dohodButton.className = 'btn-success';
                // dohodButton.innerText = 'Редактировать';
                // const dohodRemoveButton = document.createElement('button');
                // dohodRemoveButton.className = 'btn-danger';
                // dohodRemoveButton.innerText = 'Удалить';
                //
                // dohodElement.appendChild(dohodButton);
                // dohodElement.appendChild(dohodRemoveButton);
                //
                // dohodElement.appendChild(dohodElement);
                // dohodButton.appendChild(dohodButton);

                location.href = '#/dohodi';
            }


        } catch (error) {
            console.log(error);
            let nullError = document.getElementById('null-error');
            nullError.textContent = 'Такая категория уже существует';
            nullError.classList.add('input-error-text');
            nullError.parentElement.classList.add('input-group-error');
        }
    }

}