 const textInput = document.getElementById('textInput');
  const wordCount = document.getElementById('wordCount');
  const charCount = document.getElementById('charCount');
  const lineCount = document.getElementById('lineCount');

  textInput.addEventListener('input', () => {
    const text = textInput.value;

    const words = text.trim().split(/\s+/).filter(word => word.length > 0);
    wordCount.textContent = words.length;


    charCount.textContent = text.length;

    const lines = text.split('\n');
    lineCount.textContent = text ? lines.length : 0;
  });

  function clearText() {
    textInput.value = '';
    wordCount.textContent = 0;
    charCount.textContent = 0;
    lineCount.textContent = 0;
  }
  