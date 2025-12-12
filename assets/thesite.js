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

  // fonts 
  document.getElementById('montserrat').addEventListener('click', async () => {
    changeFont('Montserrat, sans-serif')
  });
  document.getElementById('comic-sans').addEventListener('click', async () => {
    changeFont('Comic Sans MS, cursive, sans-serif')
  });
  document.getElementById('pacifico').addEventListener('click', async () => {
    changeFont('Pacifico, cursive')
  });

  // colors
  document.getElementById('bright-red').addEventListener('click', async () => {
    changeBoxColor('#ff0000');
  });
  document.getElementById('dark-blue').addEventListener('click', async () => {
    changeBoxColor('#00438b');
  });
  document.getElementById('light-yellow').addEventListener('click', async () => {
    changeBoxColor('#fff9c4');
  });



}


//TODO find solutions to why the font isn't changing
//possible answer: 
function changeFont(newFont) {
  document.body.style.setProperty('font-family', newFont);
  sessionStorage.setItem('selectedFont', newFont);
  if (newFont == 'Montserrat, sans-serif') {
    document.getElementById('font-feedback').style.display = 'block';
  } else {
    document.getElementById('font-feedback').style.display = 'none';
  }
}

function changeBoxColor(newColor) {
  document.getElementById('text-box').style.setProperty('background-color', newColor);
  sessionStorage.setItem('selectedBoxColor', newColor);
  if (newColor == '#fff9c4') {
    document.getElementById('color-feedback').style.display = 'block';
  } else {
    document.getElementById('color-feedback').style.display = 'none';
  }
}