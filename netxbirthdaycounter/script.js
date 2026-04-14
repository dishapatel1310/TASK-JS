
  function calculate() {
    const input = document.getElementById('birthday').value;
    const result = document.getElementById('result');

    if (!input) {
      result.innerText = 'Please select your birthday!';
      return;
    }

    const today = new Date();
    const birthDate = new Date(input);

    let nextBirthday = new Date(today.getFullYear(), birthDate.getMonth(), birthDate.getDate());

    if (nextBirthday < today) {
      nextBirthday.setFullYear(today.getFullYear() + 1);
    }

    const diff = nextBirthday - today;

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / (1000 * 60)) % 60);

    result.innerText = `🎉 ${days} days, ${hours} hrs, ${minutes} min left!`;
  }
