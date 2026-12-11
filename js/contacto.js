document.getElementById('contactForm').addEventListener('submit', async function (e) {
  e.preventDefault();

  const formData = new FormData(this);

  try {
    const response = await fetch('enviar.php', {
      method: 'POST',
      body: formData
    });

    const result = await response.json();

    if (result.success) {
      alert('¡Mensaje enviado correctamente!');
      this.reset();
    } else {
      alert('Error: ' + result.message);
    }
  } catch (error) {
    console.error(error);
    alert('Hubo un problema al enviar el mensaje. Revisa la consola.');
  }
});