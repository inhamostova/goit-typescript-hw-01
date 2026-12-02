import { concatenation } from "./concatenation.js";
import { add } from "./test.js";
const button = document.querySelector('button');
const input = document.querySelector('input');
if (button && input) {
    button.addEventListener('click', () => {
        console.log(concatenation(input.value, 'hello!'));
        ;
    });
}
console.log(add(5, 4));
console.log(concatenation('Inga', '29'));
//# sourceMappingURL=index.js.map