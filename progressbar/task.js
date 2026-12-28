const UPLOAD_URL = 'http://localhost:3333/upload';
const form = document.querySelector('form');
const progress = document.getElementById('progress');
form.addEventListener('submit', (event) => {
    event.preventDefault();

    progress.value = 0;

    const formData = new FormData(form);

    const xhr = new XMLHttpRequest();

    xhr.open('POST', UPLOAD_URL);

    xhr.upload.addEventListener('progress', (e) => {
        if (e.lengthComputable) {

            progress.value = e.loaded / e.total;
        }
    });

    xhr.addEventListener('load', () => {
        if (xhr.status >= 200 && xhr.status < 300) {
  
            progress.value = 1;
            console.log('Файл успешно загружен');
        } else {
            console.error('Ошибка загрузки:', xhr.status, xhr.statusText);
        }
    });

    xhr.addEventListener('error', () => {
        console.error('Ошибка сети при загрузке файла');
    });

    xhr.send(formData);
});