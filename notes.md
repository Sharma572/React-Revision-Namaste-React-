* React is Js Library , it can be implement in smaller portion for example - root (default) implementation of react we can build header or any thing and implement react on that.
* It can work independatly in a small portion of app.
* React can work in your existing app also.
* We can inject react with the help of CDN link.
* Order of the code matters a lot as well as root of the app where we are injecting our code.

# Summary

* React element  is (object) createElement accept 3 parameter 1. Tag name 2. attribute or parms 3. Children. -normal element or for multiple we need pass [ element1 and element2 ,...  ]
* createRoot - it inject our react element to out root of the app
* render - it put that element to our web page basically it convert our react element to HTML to understand our browser.
* if anything written on root(div) node already then it will replaced .
