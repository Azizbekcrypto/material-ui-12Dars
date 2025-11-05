// ============================================
// TALABALAR CRUD TIZIMI
// ============================================

// Ma'lumotlar bazasi (Array)
let students = [];
let editingId = null;

// DOM elementlarini olish
const studentForm = document.getElementById('studentForm');
const studentNameInput = document.getElementById('studentName');
const studentAgeInput = document.getElementById('studentAge');
const studentCourseInput = document.getElementById('studentCourse');
const studentsTableBody = document.getElementById('studentsTableBody');
const searchInput = document.getElementById('searchInput');
const submitBtn = document.getElementById('submitBtn');
const cancelBtn = document.getElementById('cancelBtn');
const formTitle = document.getElementById('form-title');
const emptyMessage = document.getElementById('emptyMessage');
const totalStudentsEl = document.getElementById('totalStudents');

// ============================================
// 1. CREATE - Yangi talaba qo'shish
// ============================================
studentForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const name = studentNameInput.value.trim();
    const age = parseInt(studentAgeInput.value);
    const course = studentCourseInput.value;
    
    if (!name || !age || !course) {
        alert('❌ Iltimos, barcha maydonlarni to\'ldiring!');
        return;
    }
    
    if (editingId !== null) {
        // UPDATE - Tahrirlash
        updateStudent(editingId, name, age, course);
    } else {
        // CREATE - Yangi qo'shish
        addStudent(name, age, course);
    }
    
    // Formani tozalash
    resetForm();
});

// Yangi talaba qo'shish funksiyasi
function addStudent(name, age, course) {
    const newStudent = {
        id: Date.now(), // Noyob ID
        name: name,
        age: age,
        course: course,
        createdAt: new Date()
    };
    
    students.push(newStudent);
    
    // LocalStorage ga saqlash
    saveToLocalStorage();
    
    // Jadvalga chiqarish
    displayStudents();
    
    alert('✅ Talaba muvaffaqiyatli qo\'shildi!');
}

// ============================================
// 2. READ - Ma'lumotlarni ko'rsatish
// ============================================
function displayStudents(searchTerm = '') {
    // Agar qidiruv so'zi bo'lsa, filter qilish
    let filteredStudents = students;
    
    if (searchTerm) {
        filteredStudents = students.filter(student => 
            student.name.toLowerCase().includes(searchTerm.toLowerCase())
        );
    }
    
    // Jadvalni tozalash
    studentsTableBody.innerHTML = '';
    
    // Agar talabalar bo'sh bo'lsa
    if (filteredStudents.length === 0) {
        emptyMessage.classList.add('show');
        totalStudentsEl.textContent = '0';
        return;
    }
    
    emptyMessage.classList.remove('show');
    
    // Har bir talabani jadvalga qo'shish
    filteredStudents.forEach((student, index) => {
        const row = document.createElement('tr');
        
        row.innerHTML = `
            <td>${index + 1}</td>
            <td>${student.name}</td>
            <td>${student.age} yosh</td>
            <td>${student.course}-kurs</td>
            <td>
                <div class="action-buttons">
                    <button class="btn-edit" onclick="editStudent(${student.id})">
                        ✏️ Tahrirlash
                    </button>
                    <button class="btn-delete" onclick="deleteStudent(${student.id})">
                        🗑️ O'chirish
                    </button>
                </div>
            </td>
        `;
        
        studentsTableBody.appendChild(row);
    });
    
    // Statistikani yangilash
    totalStudentsEl.textContent = students.length;
}

// ============================================
// 3. UPDATE - Talabani tahrirlash
// ============================================
function editStudent(id) {
    const student = students.find(s => s.id === id);
    
    if (!student) {
        alert('❌ Talaba topilmadi!');
        return;
    }
    
    // Formaga ma'lumotlarni yuklash
    studentNameInput.value = student.name;
    studentAgeInput.value = student.age;
    studentCourseInput.value = student.course;
    
    // Edit rejimiga o'tish
    editingId = id;
    formTitle.textContent = '✏️ Talabani Tahrirlash';
    submitBtn.textContent = '💾 Saqlash';
    cancelBtn.style.display = 'block';
    
    // Formaga scroll qilish
    studentForm.scrollIntoView({ behavior: 'smooth' });
}

// Talaba ma'lumotlarini yangilash
function updateStudent(id, name, age, course) {
    const studentIndex = students.findIndex(s => s.id === id);
    
    if (studentIndex === -1) {
        alert('❌ Talaba topilmadi!');
        return;
    }
    
    students[studentIndex] = {
        ...students[studentIndex],
        name: name,
        age: age,
        course: course,
        updatedAt: new Date()
    };
    
    // LocalStorage ga saqlash
    saveToLocalStorage();
    
    // Jadvalga chiqarish
    displayStudents();
    
    alert('✅ Talaba ma\'lumotlari yangilandi!');
}

// ============================================
// 4. DELETE - Talabani o'chirish
// ============================================
function deleteStudent(id) {
    const student = students.find(s => s.id === id);
    
    if (!student) {
        alert('❌ Talaba topilmadi!');
        return;
    }
    
    const confirmDelete = confirm(`❓ ${student.name}ni o'chirishni xohlaysizmi?`);
    
    if (confirmDelete) {
        students = students.filter(s => s.id !== id);
        
        // LocalStorage ga saqlash
        saveToLocalStorage();
        
        // Jadvalga chiqarish
        displayStudents();
        
        alert('✅ Talaba o\'chirildi!');
    }
}

// ============================================
// YORDAMCHI FUNKSIYALAR
// ============================================

// Formani tozalash
function resetForm() {
    studentForm.reset();
    editingId = null;
    formTitle.textContent = 'Yangi Talaba Qo\'shish';
    submitBtn.textContent = '➕ Qo\'shish';
    cancelBtn.style.display = 'none';
}

// Bekor qilish tugmasi
cancelBtn.addEventListener('click', resetForm);

// Qidiruv funksiyasi
searchInput.addEventListener('input', function() {
    const searchTerm = searchInput.value.trim();
    displayStudents(searchTerm);
});

// ============================================
// LOCAL STORAGE
// ============================================

// LocalStorage ga saqlash
function saveToLocalStorage() {
    localStorage.setItem('students', JSON.stringify(students));
}

// LocalStorage dan yuklash
function loadFromLocalStorage() {
    const storedStudents = localStorage.getItem('students');
    
    if (storedStudents) {
        students = JSON.parse(storedStudents);
        displayStudents();
    }
}

// ============================================
// SAHIFA YUKLANGANDA
// ============================================
window.addEventListener('DOMContentLoaded', function() {
    console.log('🎓 Talabalar CRUD tizimi ishga tushdi!');
    
    // LocalStorage dan ma'lumotlarni yuklash
    loadFromLocalStorage();
    
    // Agar ma'lumot bo'lmasa, demo ma'lumotlar qo'shish (ixtiyoriy)
    if (students.length === 0) {
        // Demo ma'lumotlar (ixtiyoriy)
        const demoStudents = [
            { id: Date.now() + 1, name: 'Abdullayev Jamshid', age: 20, course: '2' },
            { id: Date.now() + 2, name: 'Karimova Nodira', age: 19, course: '1' },
            { id: Date.now() + 3, name: 'Ismoilov Sardor', age: 21, course: '3' }
        ];
        
        // Agar demo kerak bo'lsa, commentni olib tashlang:
        // students = demoStudents;
        // saveToLocalStorage();
        // displayStudents();
    }
});

// ============================================
// QOSHIMCHA FUNKSIYALAR
// ============================================

// Barcha talabalarni o'chirish (test uchun)
function deleteAllStudents() {
    const confirmDelete = confirm('⚠️ Barcha talabalarni o\'chirishni xohlaysizmi?');
    
    if (confirmDelete) {
        students = [];
        saveToLocalStorage();
        displayStudents();
        alert('✅ Barcha talabalar o\'chirildi!');
    }
}

// Console orqali chaqirish mumkin:
// deleteAllStudents()

console.log('✅ CRUD tizimi tayyor!');
console.log('📝 Quyidagi funksiyalar mavjud:');
console.log('   - addStudent(name, age, course)');
console.log('   - editStudent(id)');
console.log('   - deleteStudent(id)');
console.log('   - deleteAllStudents()');