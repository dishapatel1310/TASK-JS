

    let cur = '0', prev = '', op = '', justEvaled = false;

    const D = document.getElementById('mainDisplay');
    const E = document.getElementById('expression');
    const H = document.getElementById('history');

 
    function updateDisplay() {
      const len = cur.replace('-','').replace('.','').length;
      D.className = 'main-display' + (len > 10 ? ' xsmall' : len > 7 ? ' small' : '');
      D.textContent = cur;
    }


    document.querySelectorAll('.btn').forEach(btn => {
      btn.addEventListener('click', e => {
        const r = document.createElement('span');
        const s = Math.max(btn.offsetWidth, btn.offsetHeight);
        const rect = btn.getBoundingClientRect();
        r.className = 'ripple';
        r.style.cssText = `width:${s}px;height:${s}px;` +
          `left:${(e.clientX || rect.left + rect.width / 2) - rect.left - s / 2}px;` +
          `top:${(e.clientY || rect.top + rect.height / 2) - rect.top - s / 2}px`;
        btn.appendChild(r);
        setTimeout(() => r.remove(), 500);
      });
    });


    function fmt(n) {
      if (!isFinite(n)) return 'Error';
      const s = parseFloat(n.toPrecision(10)).toString();
      return s.length > 12 ? parseFloat(n.toExponential(6)).toString() : s;
    }

  
    function doCalc() {
      const a = parseFloat(prev), b = parseFloat(cur);
      let r;
      if      (op === '÷') r = b === 0 ? 'Error' : a / b;
      else if (op === '×') r = a * b;
      else if (op === '−') r = a - b;
      else if (op === '+') r = a + b;
      cur = r === 'Error' ? 'Error' : fmt(r);
      prev = cur;
    }

   
    function calc(k) {

      if (k >= '0' && k <= '9') {
        if (justEvaled) { cur = '0'; E.textContent = ''; justEvaled = false; }
        cur = cur === '0' ? k : (cur + k).slice(0, 12);

    
      } else if (k === '.') {
        if (justEvaled) { cur = '0'; justEvaled = false; }
        if (!cur.includes('.')) cur += '.';

   
      } else if (k === 'AC') {
        cur = '0'; prev = ''; op = '';
        justEvaled = false;
        E.textContent = ''; H.textContent = '';

      } else if (k === 'DEL') {
        if (justEvaled) { cur = '0'; E.textContent = ''; justEvaled = false; }
        else cur = cur.length > 1 ? cur.slice(0, -1) : '0';

      } else if (k === '%') {
        cur = fmt(parseFloat(cur) / 100);

      
      } else if (['÷','×','−','+'].includes(k)) {
        if (op && !justEvaled) doCalc();
        prev = cur; op = k; justEvaled = false;
        E.textContent = cur + ' ' + k;
        cur = '0';

      
      } else if (k === '=') {
        if (!op) return;
        const expr = prev + ' ' + op + ' ' + cur;
        doCalc();
        H.textContent = expr + ' =';
        E.textContent = '';
        op = ''; justEvaled = true;
      }

      updateDisplay();
    }

  
    document.addEventListener('keydown', e => {
      const map = {
        '0':'0','1':'1','2':'2','3':'3','4':'4',
        '5':'5','6':'6','7':'7','8':'8','9':'9',
        '.':'.', 'Enter':'=', '=':'=',
        'Backspace':'DEL', 'Escape':'AC',
        '+':'+', '-':'−', '*':'×', '/':'÷', '%':'%'
      };
      if (map[e.key]) { e.preventDefault(); calc(map[e.key]); }
    });
  

