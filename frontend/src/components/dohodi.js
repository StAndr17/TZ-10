

export class Dohodi {
    constructor() {
         this.removeButton = document.getElementById('remove');
         this.block = document.getElementsByClassName('block');

         this.removeButton.onclick = function(e) {
            this.block.classList.remove('block');
         }
    }
}