// Завдання 1
function getPromise() {
    return new Promise((resolve) => {
        resolve(["Text", 50]);
    });
}
getPromise().then((data) => {
    console.log("Завдання 1:", data);
});
function compare(top, bottom) {
    return {
        name: top.name,
        color: top.color,
        position: bottom.position,
        weight: bottom.weight,
    };
}
const resultCompare = compare({ name: "Mariya", color: "white" }, { position: 1, weight: 60 });
console.log("Завдання 2:", resultCompare);
// Завдання 3
function merge(objA, objB) {
    return Object.assign({}, objA, objB);
}
const resultMerge = merge({ name: "Mariya" }, { age: 15 });
console.log("Завдання 3:", resultMerge);
class Component {
    constructor(props) {
        this.props = props;
    }
}
class Page extends Component {
    pageInfo() {
        console.log(this.props.title);
    }
}
const page = new Page({
    title: "Hello!",
});
console.log("Завдання 4:");
page.pageInfo();
export {};
//# sourceMappingURL=main.js.map