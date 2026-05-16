function sendMessage(){

  const input = document.getElementById('userInput');

  const msg = input.value;

  const messages = document.getElementById('messages');

  messages.innerHTML += `
    <div>
      <b>YOU:</b> ${msg}
    </div>
  `;

  setTimeout(()=>{

    messages.innerHTML += `
      <div>
        <b>AI:</b>
        Welcome to EXPLORE MORE universe.
      </div>
    `;

  },500);

  input.value='';
}