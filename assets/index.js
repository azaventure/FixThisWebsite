window.addEventListener("load", setup);

function setup() {
  var font = sessionStorage.getItem('selectedFont');
  var box_color = sessionStorage.getItem('selectedBoxColor');
  // set font based on storage
  if (font) {
    document.body.style.setProperty('font-family', font);
  }
  if (box_color) {
    document.getElementById('text-box').style.setProperty('background-color', box_color);
  }

  if (window.location.pathname.endsWith('colors.html')) {
    document.getElementById('color-red').addEventListener('click', async () => {
      changeBoxColor('#ff0000ff');
    });
    document.getElementById('color-white').addEventListener('click', async () => {
      changeBoxColor('#F1E9DB');
    });
    document.getElementById('color-green').addEventListener('click', async () => {
      changeBoxColor('#00ff40ff');
    });
  }
  if (window.location.pathname.endsWith('fonts.html')) {
    document.getElementById('montserrat').addEventListener('click', async () => {
      changeFont('Montserrat, sans-serif')
    });
    document.getElementById('comic-sans').addEventListener('click', async () => {
      changeFont('Comic Sans MS, cursive, sans-serif')
    });
    document.getElementById('pacifico').addEventListener('click', async () => {
      changeFont('Pacifico, cursive')
    });
  }
}


//TODO find solutions to why the font isn't changing
//possible answer: 
function changeFont(newFont) {
  document.body.style.setProperty('font-family', newFont);
  sessionStorage.setItem('selectedFont', newFont);
}

function changeBoxColor(newColor) {
  document.getElementById('text-box').style.setProperty('background-color', newColor);
  sessionStorage.setItem('selectedBoxColor', newColor);
}