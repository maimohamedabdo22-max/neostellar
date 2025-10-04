 window.onload = () => {
  const sunny = document.querySelector('.sunny');
  const voice = document.getElementById('sunny-voice');
  const moveSound = document.getElementById('sunny-move-sound');
  const circles = document.querySelectorAll('.phases > .circle');
  const arrows = document.querySelectorAll('.phases > .arrow');
  const talkBtn = document.getElementById('talkBtn');
  const phaseSound = document.getElementById('phase-sound');

  // بعد ثانية: Sunny تظهر وتكبر مع تشغيل صوت الحركة
  setTimeout(() => {
    console.log("Playing move.wav with .show");
    moveSound.currentTime = 0;
    moveSound.play().catch(error => {
      console.error("Error playing move.wav with .show:", error);
    });
    sunny.classList.add('show');
    sunny.addEventListener('transitionend', () => {
      talkBtn.style.display = "block";
    }, { once: true });
  }, 1000);

  // لما تدوسي على الزر: تشغيل صوت sunny-voice وبعد ما يخلّص تبدأ الدواير والأسهم
  talkBtn.addEventListener("click", () => {
    talkBtn.style.display = "none";
    console.log("Playing sunny.opus with button click");
    voice.currentTime = 0;
    voice.play().catch(error => {
      console.error("Error playing sunny.opus:", error);
    });

    // تسلسل الدواير يبدأ بعد ما صوت sunny-voice يخلّص
    voice.addEventListener('ended', () => {
      // نعرض الدواير مع الصوت
      circles.forEach((el, index) => {
        setTimeout(() => {
          el.classList.add("show");
          phaseSound.currentTime = 0;
          phaseSound.play().catch(error => {
            console.error("Error playing phase.mp3:", error);
          });
        }, index * 800);
      });

      // نعرض السهام بعد الدواير بدون صوت
      arrows.forEach((el, index) => {
        setTimeout(() => {
          el.classList.add("show");
        }, index * 800);
      });

      // بعد انتهاء الدواير والسهام، Sunny تتحرك مع صوت الحركة
      const totalTime = circles.length * 800;
      setTimeout(() => {
        console.log("Playing move.wav with .move-to-first");
        moveSound.currentTime = 0;
        moveSound.play().catch(error => {
          console.error("Error playing move.wav with .move-to-first:", error);
        });
        sunny.classList.add("move-to-first");
      }, totalTime + 500);
    }, { once: true });
  });
};