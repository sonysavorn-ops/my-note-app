const noteArea = document.getElementById('note-area');
const saveBtn = document.getElementById('save-btn');

// ១. បើក App មកវិញ ឱ្យវាបង្ហាញអត្ថបទដែលបាន Save ទុកមុន
window.onload = () => {
    const savedNote = localStorage.getItem('myNote');
    if (savedNote) {
        noteArea.value = savedNote;
    }
};

// ២. ពេលចុចប៊ូតុង រក្សាទុក វាហ្នឹង Save ចូល LocalStorage
saveBtn.onclick = () => {
    localStorage.setItem('myNote', noteArea.value);
    alert('រក្សាទុកបានជោគជ័យ!');
};

// ៣. បន្ថែម៖ Save ដោយស្វ័យប្រវត្តិពេលអ្នកកំពុងសរសេរ (Auto-save)
noteArea.oninput = () => {
    localStorage.setItem('myNote', noteArea.value);
};