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

  // background colors
  document.getElementById('bg-gradient-1').addEventListener('click', async () => {
    changeBackgroundColor('#25283D', '#5DB7DE');
  });
  document.getElementById('bg-gradient-2').addEventListener('click', async () => {
    changeBackgroundColor('#00ff00', '#ff0000');
  });
  document.getElementById('bg-gradient-3').addEventListener('click', async () => {
    changeBackgroundColor('#f700ff', '#ffff00');
  });

  // font sizes
  document.getElementById('font-small').addEventListener('click', async () => {
    changeFontSize('0.8rem');
  });
  document.getElementById('font-medium').addEventListener('click', async () => {
    changeFontSize('1.2rem');
  });
  document.getElementById('font-large').addEventListener('click', async () => {
    changeFontSize('2rem');
  });

  // cat description
  document.getElementById('desc1').addEventListener('click', async () => {
    document.getElementById('cat-description').innerText = "Above is a picture of an orange cat sitting on a wooden floor. Its eyes are closed and it has a calm facial expression. Its paws are tucked under its body. The cat has darker orange stripes as well as brighter white stripes. There is fur sticking out of its ears.";
    document.getElementById('description-feedback').style.display = 'block';
  });
  document.getElementById('desc2').addEventListener('click', async () => {
    document.getElementById('cat-description').innerText = "Above is a picture of my cat. He is there.";
    document.getElementById('description-feedback').style.display = 'none';
  });
  document.getElementById('desc3').addEventListener('click', async () => {
    document.getElementById('cat-description').innerText = "Above is a picture of an absolutely adorable cat who I love so much. The way he is sitting is so cute, I just want to hug him forever!!!";
    document.getElementById('description-feedback').style.display = 'none';
  });
}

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

function changeFontSize(newSize) {
  document.querySelectorAll("#text-box p").forEach((element) => {
    element.style.setProperty('font-size', newSize);
  });
  if (newSize == '1.2rem') {
    document.getElementById('size-feedback').style.display = 'block';
  } else {
    document.getElementById('size-feedback').style.display = 'none';
  }
}

// set the gradient
function changeBackgroundColor(fromColor, toColor) {
  document.body.style.setProperty('background-image', 'linear-gradient(45deg,' + fromColor + ', ' + toColor + ')');
  if (fromColor == '#25283D') {
    document.getElementById('background-feedback').style.display = 'block';
  } else {
    document.getElementById('background-feedback').style.display = 'none';
  }
}