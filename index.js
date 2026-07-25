const menuIcon = document.querySelector('.menu_icon');
const navMenu = document.querySelector('.header nav');

const departureInput = document.getElementById('departure');
const returnInput = document.getElementById('returnDate');

const counterMinus = document.getElementById('counter_minus');
const counterPlus = document.getElementById('counter_plus');
const counterValue = document.getElementById('counter_value');

// ОТКРЫТИЕ-ЗАКРЫТИЕ ВЫПАДАЮЩЕГО МЕНЮ
menuIcon.addEventListener('click', () => {
    navMenu.classList.toggle('menu_active')
});

// ФОРМА

const ticketsForm = document.querySelector('#tickets form');
ticketsForm.addEventListener('submit', event => {
    event.preventDefault();
    let formData = new FormData(ticketsForm);
    const  data = {
        ...Object.fromEntries(formData), 
        people_cnt: cntValue
    }
    console.log(data);
    
})


// СЧЕТЧИК
let cntValue = 1;
if (counterMinus && counterPlus && counterValue) {
    counterValue.innerText = cntValue;

    counterMinus.addEventListener('click', () => {
        if (cntValue > 1) {
            --cntValue;
            counterValue.innerText = cntValue;
        }
    })

    counterPlus.addEventListener('click', () => {
        if (cntValue < 12) {
            ++cntValue;
            counterValue.innerText = cntValue;
        }
    })
}


// DATE PICKER

const createPicker = () =>  flatpickr(departureInput, {
    mode: "range",
    showMonths: window.innerWidth <= 704 ? 1: 2,
    locale: "ru",
    dateFormat: "d.m.Y",
    closeOnSelect: false,   // не закрываем сразу — закрытие по кнопке Apply
    minDate: "today",

    onOpen: function () {
        departureInput.classList.add('active');
        returnInput.classList.add('active');
    },
    onClose: function () {
        departureInput.classList.remove('active');
        returnInput.classList.remove('active');
    },

    // Главное: при любом изменении выбора — раскладываем даты по двум полям
    onChange: function (selectedDates, dateStr, instance) {
        departureInput.value = selectedDates[0]
            ? instance.formatDate(selectedDates[0], "d.m.Y")
            : "";
        returnInput.value = selectedDates[1]
            ? instance.formatDate(selectedDates[1], "d.m.Y")
            : "";
    },

    onReady: function (selectedDates, dateStr, instance) {
        addFooter(instance);
    }
});

let picker = createPicker();
window.addEventListener("resize", () => {
    const months = window.innerWidth <= 704 ? 1: 2;
    
        if (picker.config.showMonths !== months) {
            picker.destroy();
            picker = createPicker();
        }
});

// Клик по "Return" открывает тот же календарь, что и "Departure"
returnInput.addEventListener("click", () => picker.open());


function addFooter(instance) {
    const footer = document.createElement("div");
    footer.className = "fp-footer";

    const resetBtn = document.createElement("button");
    resetBtn.type = "button";
    resetBtn.className = "fp-reset";
    resetBtn.textContent = "Reset";
    resetBtn.addEventListener("click", (e) => {
        e.preventDefault();
        instance.clear();
        departureInput.value = "";
        returnInput.value = "";
    });

    const applyBtn = document.createElement("button");
    applyBtn.type = "button";
    applyBtn.className = "fp-apply";
    applyBtn.textContent = "Apply";
    applyBtn.addEventListener("click", (e) => {
        e.preventDefault();
        instance.close();
    });

    footer.appendChild(resetBtn);
    footer.appendChild(applyBtn);
    instance.calendarContainer.appendChild(footer);
}


// FAQs блок

// Представим, что мы получили данные с сервера...
const faqs = [
    {
        question: "Alpine Bus Journeys?",
        answer: "Forget crowded cities! Alpine Bus Journeys are your comfy seat with panoramic windows to breathtaking mountain vistas, charming villages, and air so fresh it might make you yodel (please don't, unless you're outside). It's transportation with a side of unparalleled scenery (and maybe a hairpin turn)."
    },
    {
        question: "What about seating options?",
        answer: "Forget crowded cities! Alpine Bus Journeys are your comfy seat with panoramic windows to breathtaking mountain vistas, charming villages, and air so fresh it might make you yodel (please don't, unless you're outside). It's transportation with a side of unparalleled scenery (and maybe a hairpin turn)."
    },
    {
        question: "What is the Alpine Wallet?",
        answer: "Forget crowded cities! Alpine Bus Journeys are your comfy seat with panoramic windows to breathtaking mountain vistas, charming villages, and air so fresh it might make you yodel (please don't, unless you're outside). It's transportation with a side of unparalleled scenery (and maybe a hairpin turn)."
    },
    {
        question: "Why a Bus Station Fee?",
        answer: "Forget crowded cities! Alpine Bus Journeys are your comfy seat with panoramic windows to breathtaking mountain vistas, charming villages, and air so fresh it might make you yodel (please don't, unless you're outside). It's transportation with a side of unparalleled scenery (and maybe a hairpin turn)."
    },
    {
        question: "Vitae sollicitudin vitae libero tincidunt",
        answer: "Forget crowded cities! Alpine Bus Journeys are your comfy seat with panoramic windows to breathtaking mountain vistas, charming villages, and air so fresh it might make you yodel (please don't, unless you're outside). It's transportation with a side of unparalleled scenery (and maybe a hairpin turn)."
    },
    {
        question: "Why are buses late?",
        answer: "Forget crowded cities! Alpine Bus Journeys are your comfy seat with panoramic windows to breathtaking mountain vistas, charming villages, and air so fresh it might make you yodel (please don't, unless you're outside). It's transportation with a side of unparalleled scenery (and maybe a hairpin turn)."
    }
]

const faqsContainer = document.querySelector('.faqs_container');

faqs.forEach(({ question, answer}) => {
    const detailsElem = document.createElement('details');
    const summaryElem = document.createElement('summary');
    const pElem = document.createElement('p');

    summaryElem.innerText = question;
    pElem.innerText = answer;

    detailsElem.append(summaryElem, pElem);
    faqsContainer.append(detailsElem);
})

const allDetailsItems = document.querySelectorAll('.faqs_container details');

allDetailsItems.forEach(item => {
    item.addEventListener('toggle', () => {
        if(item.open) {
            allDetailsItems.forEach(otherItem => {
                if(otherItem !== item){
                    otherItem.open = false
                }
            })
        }
    })
});

// item - это один конкретный <details>
// На каждый <details> вешаем слушатель события


// Скрытие Return data, если выбрано One way
const oneWay = document.querySelector('#oneWay');
const roundWay = document.querySelector('#roundWay');
const returnDate = document.querySelector('#returnDate');


oneWay.addEventListener('click', function () {
    returnDate.style.display = 'none';
    returnDate.value = '';
});

roundWay.addEventListener('click', function () {
    returnDate.style.display = 'block';
});




