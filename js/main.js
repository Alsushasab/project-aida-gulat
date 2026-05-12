document.addEventListener("DOMContentLoaded", function () {
  const scrollBtn = document.querySelector("[data-scroll]");

  if (scrollBtn) {
    scrollBtn.addEventListener("click", function (e) {
      e.preventDefault();

      const targetId = this.getAttribute("href");
      const targetSection = document.querySelector(targetId);

      if (targetSection) {
        targetSection.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }
    });
  }
});

// Функция для открытия модалки
function openPhoto(imageSrc, captionText) {
    const modal = document.getElementById("photo-modal");
    const modalImg = document.getElementById("modal-img");
    const caption = document.getElementById("modal-caption");

    modal.style.display = "flex";
    modalImg.src = imageSrc;
    caption.innerHTML = captionText;
}

// Закрытие при клике на крестик
document.querySelector(".modal__close").onclick = function() {
    document.getElementById("photo-modal").style.display = "none";
};

// Закрытие при клике мимо картинки
window.onclick = function(event) {
    const modal = document.getElementById("photo-modal");
    if (event.target == modal) {
        modal.style.display = "none";
    }
};

// Инициализируем маленький слайдер
const swiperExtra = new Swiper(".swiper-extra", {
    effect: "fade", // Плавное исчезновение
    allowTouchMove: false, // Чтобы нельзя было крутить его отдельно
});

// Инициализируем основной слайдер
const swiperMain = new Swiper(".swiper-main", {
    loop: true,
    navigation: {
        nextEl: ".next-main",
        prevEl: ".prev-main",
    },
    // Связка: крутишь этот — крутится и тот
    on: {
        slideChange: function () {
            swiperExtra.slideTo(this.realIndex);
        }
    }
});

const backToTopBtn = document.getElementById("backToTop");

// Показываем кнопку при скролле вниз на 300px
window.onscroll = function() {
  if (document.body.scrollTop > 300 || document.documentElement.scrollTop > 300) {
    backToTopBtn.style.display = "flex";
    backToTopBtn.style.alignItems = "center";
    backToTopBtn.style.justifyContent = "center";
  } else {
    backToTopBtn.style.display = "none";
  }
};

// При нажатии плавно возвращаемся наверх
backToTopBtn.addEventListener("click", function() {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
});

document.addEventListener("DOMContentLoaded", function () {
    const feedbackForm = document.querySelector('form.feedback__form'); // Ищем именно ТЕГ form

    if (feedbackForm) {
        feedbackForm.addEventListener('submit', function (e) {
            e.preventDefault(); // Останавливаем переход по ссылке

            const btn = this.querySelector('button');
            const formData = new FormData(this); // Теперь 'this' — это точно FORM
            const data = new URLSearchParams(formData);

            fetch('http://localhost:3000/send-message', {
                method: 'POST',
                body: data,
                headers: {
                    'Content-Type': 'application/x-www-form-urlencoded'
                }
            })
            .then(response => {
                if (response.ok) {
                    this.reset(); // Очищаем поля
                    
                    // Визуальный эффект
                    btn.style.backgroundColor = '#25726e'; 
                    btn.style.opacity = '0.7';
                    btn.textContent = 'ОТПРАВЛЕНО';
                    btn.disabled = true;

                    setTimeout(() => {
                        btn.style.backgroundColor = '';
                        btn.style.opacity = '';
                        btn.textContent = 'ОТПРАВИТЬ';
                        btn.disabled = false;
                    }, 3000);
                }
            })
            .catch(error => {
                console.error('Ошибка:', error);
                alert('Запусти сервер node server.js!');
            });
        });
    }
});