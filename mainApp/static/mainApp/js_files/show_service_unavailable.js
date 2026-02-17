// const submitFileBtn = document.querySelectorAll('.unavailable-service-btn');
// let paragraph = document.querySelector('.unavailable-message-paragraph');
// const serviceUnavailableBlock = document.querySelector('.service-unavailable-block');
// submitFileBtn.forEach(
//     btn => {
//         btn.addEventListener('click', (e) => {
//             e.preventDefault();
//             serviceUnavailableBlock.innerHTML = `
//             <strong><i class="fa-solid fa-bell"></i>Notification</strong>
//             <p class='unavailable-message-paragraph'>Thank you for trying to use this service, 
//             but currently the service is unavailable,
//              we'll notify you when it becomes available</p>`

//             if(serviceUnavailableBlock.style.display === 'none') {
//                 serviceUnavailableBlock.style.display = 'flex';
//             } else {
//                 serviceUnavailableBlock.style.display = 'none';
//             }
//         });
//     }
// )

const submitFileBtn = document.querySelectorAll('.unavailable-service-btn');
const content = document.querySelector('.service-unavailable-block');
submitFileBtn.forEach(
    btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();

            let target = btn.dataset.target;

            content = document.getElementById(target).innerHTML = `<strong><i class="fa-solid fa-bell"></i>Notification</strong>
            <p class='unavailable-message-paragraph'>Thank you for trying to use this service, 
             but currently the service is unavailable,
            we'll notify you when it becomes available</p>`

            if(content.style.display == 'none') {
                serviceUnavailableBlock.style.display = 'flex';
            } else {
                content.style.display = 'none'
            }
        })
    }
)