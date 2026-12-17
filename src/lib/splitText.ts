export function splitEl(el: HTMLElement, { mask = true } = {}) {
  const chars: HTMLElement[] = [];
  const words: HTMLElement[] = [];

  const temp = document.createElement("div");
  temp.innerHTML = el.innerHTML;
  el.innerHTML = "";

  function walk(node: Node, parent: HTMLElement) {
    node.childNodes.forEach((n) => {
      if (n.nodeType === Node.TEXT_NODE) {
        const text = n.textContent || "";
        text.split(/(\s+)/).forEach((tok) => {
          if (!tok) return;
          if (/^\s+$/.test(tok)) {
            parent.appendChild(document.createTextNode(" "));
            return;
          }
          const w = document.createElement("span");
          w.className = "w" + (mask ? " mask" : "");
          const wi = document.createElement("span");
          wi.className = "wi";
          [...tok].forEach((ch) => {
            const c = document.createElement("span");
            c.className = "c";
            c.textContent = ch;
            wi.appendChild(c);
            chars.push(c);
          });
          w.appendChild(wi);
          parent.appendChild(w);
          words.push(wi);
        });
      } else if (n.nodeName === "BR") {
        parent.appendChild(n.cloneNode());
      } else if (n.nodeType === Node.ELEMENT_NODE) {
        const cl = n.cloneNode(false) as HTMLElement;
        parent.appendChild(cl);
        walk(n, cl);
      }
    });
  }

  walk(temp, el);
  return { chars, words };
}
