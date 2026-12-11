function resetpage(id) {
  //
  //creatanelemn(`kng`, `clss`, `id`, `name`, `style`, `title`, `type`, `value`, `elem`, `onclick`, `disabled`, `innertext`);
  if (id == 0) {
    let inp = creatanelemn(`input`, ``, `inp`, ``, ``, ``, `text`, ``, ``, ``, ``, ``);
    inp.setAttribute("placeholder", "Enter URL")
    let btn = creatanelemn(`input`, ``, ``, ``, ``, ``, `button`, `Set`, ``, `resetpage(1)`, ``, ``);
    let cont = creatanelemn(`div`, `container`, ``, ``, ``, ``, ``, ``, inp, ``, ``, ``);
    cont.appendChild(btn);
    let bg = creatanelemn(`div`, `bg`, `bg`, ``, ``, ``, ``, ``, cont, ``, ``, ``);
    document.querySelector('body').appendChild(bg);
  }
  else {
    //
    let URl = document.querySelector('#inp').value;
    window.history.pushState({ page: 'new-view' }, '', URL);
    document.querySelector('#bg').remove();
    let tx = URl.replace("https://", "");
    document.querySelector('#thewebsite').innerText = tx;
    tx = URl.replace(".com", "");
    document.querySelector('title').innerText = tx;
  }
}
function creatanelemn(kng, clss, id, name, style, title, type, value, elem, onclick, disabled, innertext) {
  const kingbck = document.createElement(kng);
  if (clss != "") {
    kingbck.setAttribute('class', clss);
  }
  if (id != "") {
    kingbck.setAttribute('id', id);
  }
  if (name != "") {
    kingbck.setAttribute('name', name);
  }
  if (style != "") {
    kingbck.setAttribute('style', style);
  }
  if (title != "") {
    kingbck.setAttribute('title', title);
  }
  if (type != "") {
    kingbck.setAttribute('type', type);
  }
  if (value != "") {
    kingbck.setAttribute('value', value);
  }
  if (onclick != "") {
    kingbck.setAttribute('onclick', onclick);
  }
  if (disabled != "") {
    kingbck.setAttribute('disabled', disabled);
  }
  if (innertext != "") {
    kingbck.innerText = innertext;
  }
  if (elem != "") {
    kingbck.appendChild(elem);
  }
  return kingbck;
}
document.addEventListener('DOMContentLoaded', (event) => {
  resetpage(0);
});
