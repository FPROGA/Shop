export function getAccordion() {
    const accordionButtons = document.querySelectorAll('.accordion__btn');
    
    accordionButtons.forEach(button => {
      button.addEventListener('click', function() {
        const content = this.nextElementSibling;
        
        if (this.classList.contains('accordion__btn--active')) {
          this.classList.remove('accordion__btn--active');
          content.style.display = 'none';
        } else {
          document.querySelectorAll('.accordion__btn--active').forEach(activeBtn => {
            activeBtn.classList.remove('accordion__btn--active');
            activeBtn.nextElementSibling.style.display = 'none';
          });
          
          this.classList.add('accordion__btn--active');
          content.style.display = 'flex';
        }
      });
    });
  }