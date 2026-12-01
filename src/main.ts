// Завдання 1
function getPromise(): Promise<(string | number)[]> {
  return new Promise((resolve) => {
    resolve(["Text", 50]);
  });
}

getPromise().then((data) => {
  console.log("Завдання 1:", data);
});


// Завдання 2
type AllType = {
  name: string;
  position: number;
  color: string;
  weight: number;
};

function compare(
  top: Pick<AllType, "name" | "color">,
  bottom: Pick<AllType, "position" | "weight">,
): AllType {



    
  return {
    name: top.name,
    color: top.color,
    position: bottom.position,
    weight: bottom.weight,
  };
}

const resultCompare = compare(
  { name: "ivan", color: "white" },
  { position: 1, weight: 76 },
);

console.log("Завдання 2:", resultCompare);


// Завдання 3
function merge<T extends object, U extends object>(objA: T, objB: U): T & U {
  return Object.assign({}, objA, objB);
}

const resultMerge = merge({ name: "ivan" }, { age: 12 });

console.log("Завдання 3:", resultMerge);


// Завдання 4
interface IPage {
  title: string;
}

class Component<T> {
  constructor(public props: T) {}
}

class Page<T extends IPage> extends Component<T> {
  pageInfo() {
    console.log(this.props.title);
  }
}

const page = new Page({
  title: "Hello!",
});

console.log("Завдання 4:");
page.pageInfo();