// Black object is For attribute
// create object 
const heading = React.createElement(
    "h1", // 
    {id:"Heading"},  // props and attribute
    "Hello From React" // children
); 

console.log(heading); // React h1 react element; show object {}

const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(heading); // this render method converted heading object to h1 tag and showed to the dom