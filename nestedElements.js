{
  /* <div id="parent">
    <div id="child">
        <h1 id="heading">I am h1 tag</h1>
        <h2 id="heading">I am h2 tag</h2>
    </div>
</div> */
}

const parent = React.createElement(
  "div",
  { id: "parent" },
 [
     React.createElement(
    "div",
    { id: "child" },
    [
        React.createElement("h1", { id: "heading" }, "I am H1 tag"),
        React.createElement("h2", { id: "heading" }, "I am H2 tag")
    ]
  ),
   React.createElement(
    "div",
    { id: "child2" },
    [
        React.createElement("h1", { id: "heading" }, "I am H1 tag"),
        React.createElement("h2", { id: "heading" }, "I am H2 tag")
    ]
  )
 ]
);
// ReactElement(object) => HTML(browser Understand)
console.log(parent); // This is object and it is react element 

const root = ReactDOM.createRoot(document.getElementById("root"));

// While it is rending to the DOM it convert to the HTML.
root.render(parent);
