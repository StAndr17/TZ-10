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
            this.createNewExpenseCategory().then();
        }

        this.dohodRemoveButton.onclick = function (e) {
            e.preventDefault();
            location.href = '#/dohodi';
        }
    }

    async createNewExpenseCategory() {
        const userInfo = Auth.getUserInfo();
        console.log('userInfo', userInfo);
        const result = await CustomHttp.request(config.host + '/categories/income', 'POST', {
            user_id: userInfo.value,
            title: this.categoryInput.value.trim(),
        })
        console.log('result', result);

        let nullError = document.getElementById('null-error');
        nullError.classList.remove('input-error-text');
        nullError.textContent = ''
        nullError.parentElement.classList.remove('input-group-error');

        try {
            if (result) {
                if (result.error) {
                    if (nullError.value) {
                        nullError.textContent = 'Поле пустое';
                        nullError.classList.add('input-error-text');
                        null.parentElement.classList.add('input-group-error');
                    }
                } else {
                    const dohodElement = document.createElement('div');

                    const dohodButton = document.createElement('button');
                    dohodButton.className = 'btn-success';
                    dohodButton.innerText = 'Редактировать';
                    const dohodRemoveButton = document.createElement('button');
                    dohodRemoveButton.className = 'btn-danger';
                    dohodRemoveButton.innerText = 'Удалить';

                    dohodElement.appendChild(dohodButton);
                    dohodElement.appendChild(dohodRemoveButton);

                    dohodElement.appendChild(dohodElement);
                    dohodButton.appendChild(dohodButton);


                    this.createNewExpenseCategory().then();
                    location.href = '#/dohodi';
                }

            }
        }
        catch
            (error)
            {
                console.log(error);
            }
        }

}