const notes = [
  { title: "alpha", content: "first letter" },
  { title: "beta", content: "second letter" },
  { title: "gamma", content: "third letter" }
];

const form = document.getElementsByTagName("form")[0];

form.onsubmit = addNote;

function addNote(e) {
  e.preventDefault()
  const li = document.createElement("li");
  const ul = document.getElementsByTagName("ul")[0];
  const h2 = document.createElement("h2");
  const p = document.createElement("p");
  h2.append(form.title.value);
  p.append(form.content.value);
  li.append(h2, p);
  ul.append(li);
  form.reset();
}





