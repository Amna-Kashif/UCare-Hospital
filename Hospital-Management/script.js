 const slider = document.getElementById('doctorSlider');
  const nextBtn = document.getElementById('nextBtn');
  const prevBtn = document.getElementById('prevBtn');

  nextBtn.addEventListener('click', () => {
    slider.scrollBy({ left: 290, behavior: 'smooth' }); 
  });

  prevBtn.addEventListener('click', () => {
    slider.scrollBy({ left: -290, behavior: 'smooth' });
  });

   document.getElementById('backToTop').addEventListener('click', function () {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
