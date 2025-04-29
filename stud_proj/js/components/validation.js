export function setupFormValidation() {
    const form = document.getElementById('form');
    
    if (!form) return; 
  
    const validation = new JustValidate('#form', {
      validateBeforeSubmitting: true, 
    });
  
    validation
      .addField('#name', [
        {
          rule: 'required',
          errorMessage: 'Введите имя',
        },
        {
          rule: 'minLength',
          value: 3,
          errorMessage: 'Имя должно содержать минимум 3 символа',
        },
        {
          rule: 'maxLength',
          value: 20,
          errorMessage: 'Имя должно содержать максимум 20 символов',
        },
      ])
      .addField('#email', [
        {
          rule: 'required',
          errorMessage: 'Введите электронную почту',
        },
        {
          rule: 'email',
          errorMessage: 'Введите корректный email',
        },
      ])
      .addField('#agree', [
        {
          rule: 'required',
          errorMessage: 'Необходимо ваше согласие',
        },
      ])
      .onSuccess(async (event) => {
        event.preventDefault();

        const formData = {
          name: form.querySelector('#name').value,
          email: form.querySelector('#email').value,
          agree: form.querySelector('#agree').checked,
        };
  
        try {
          const response = await fetch("https://httpbin.org/post", {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify(formData),
          });
          
          const result = await response.json();
          alert('Форма успешно отправлена!');
        } catch (error) {
          alert('Произошла ошибка при отправке формы');
        }
      });
  }