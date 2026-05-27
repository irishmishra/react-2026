// JSX - JavaScript XML
// JSX is a syntax extension that lets you wirte HTML-link code inside JavaScript. It's primrily used in react.

// Vamilla.js

// function createElementJS() {
//   const h1 = document.createElement("h1");
//   const p = document.createElement("p");

//   h1.setAttribute("class", "heading");
//   const body = document.querySelector("body");
//   body.append(h1, p);
// }
// createElementJS();

// Using jsx;
// First Character: uppercase;
// jsx must return(<div> </div>)
// jsx call: <CreateElemenetJS>
function CreateElementJs(){
  return(
    <>
    <div className="container">
      <h1>React padh rahe hain yayayayaya!</h1>
      <p>Pragraph Tag hun!!</p>
    </div>
    <div className="container">
      <h1>React padh rahe hain yayayayaya!</h1>
      <p>Pragraph Tag hun!!</p>
    </div>
    </>
  )

};
<CreateElementJs/>