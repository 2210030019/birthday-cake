const element = document.querySelector(".candles-lit");
const image= document.querySelector(".card");

// setTimeout(() => {
//     console.log("remove");
//     element.parentNode.removeChild(element);
// }, 2000);

async function startSoundDetection() {
  const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
  const audioContext = new AudioContext();
  const analyser = audioContext.createAnalyser();
  const source = audioContext.createMediaStreamSource(stream).connect(analyser);
  
  const data = new Uint8Array(analyser.frequencyBinCount);

  const check = () => {
    analyser.getByteFrequencyData(data);
    const volume = data.reduce((a, b) => a + b) / data.length;

    if (volume > 10) {
        setTimeout(() => {
            element.remove();
        }, 800);
        setTimeout(() => {
            console.log(image.classList.remove('hidden'));
        }, 1200);
      stream.getTracks().forEach(t => t.stop()); // Stop mic once done
      return; 
    }
    requestAnimationFrame(check);
  };
  check();
}

startSoundDetection()

