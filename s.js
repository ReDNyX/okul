// JavaScript source code
function listeyeEkle(inputId, listeId)
{
    const input = document.getElementById(inputId);
    const liste = document.getElementById(listeId);
    const deger = input.value.trim(); /* trim sondaki boşluğu siler */

    if (deger==='') {
        return;
    }

   

    const silBtn = document.createElement('button');
    silBtn.type = 'button';
    silBtn.className = 'sil';
    silBtn.textContent = 'sil';

    const li = document.createElement('li');
    li.textContent = deger;
    liste.appendChild(li);
    input.value = '';
    li.appendChild(silBtn);
}
document.getElementById('urunEkle').onclick =
    function () { listeyeEkle('urun', 'alisveris'); }

document.getElementById('gorevEkle').onclick =
    function () { listeyeEkle('gorev', 'gorevler'); }

function listedenSil(e) {
    if (e.target.classList.contains('sil')) {
        e.target.closest('li').remove();
    }
}

function tablodanSil(e) {
    if (e.target.classList.contains('sil')) {
        e.target.closest('tr').remove();
    }
}

document.getElementById('alisveris').onclick = listedenSil;
document.getElementById('gorevler').onclick = listedenSil;
document.getElementById('ogrenciTablosu').onclick = tablodanSil;


function listeyeEkle() {

    if (deger === '') {
        return;
    }



    const silBtn = document.createElement('button');
    silBtn.type = 'button';
    silBtn.className = 'sil';
    silBtn.textContent = 'sil';

    const li = document.createElement('li');
    li.textContent = deger;
    liste.appendChild(li);
    input.value = '';
    li.appendChild(silBtn);


  
}

function tablo() {
    const numaraInput = document.getElementById('ogrenciTabloInputNo');
    const isimInput = document.getElementById('ogrenciTabloInputIsim');
    const notInput = document.getElementById('ogrenciTabloInputNot');
    const tbody = document.querySelector('#ogrenciTablosu tbody');

    const numara = numaraInput.value.trim();
    const isim = isimInput.value.trim();
    const notDegeri = Number(notInput.value);

    if (!numara || !isim || notInput.value === '') {
        alert('Lütfen tüm alanları doldurun.');
        return;
    }

    let sonuc = notDegeri >= 50 ? 'Geçti' : 'Kaldı';

    const tr = document.createElement('tr');

    const tdNo = document.createElement('td');
    tdNo.textContent = numara;

    const tdIsim = document.createElement('td');
    tdIsim.textContent = isim;

    const tdNot = document.createElement('td');
    tdNot.textContent = notDegeri;

    const tdSonuc = document.createElement('td');
    tdSonuc.textContent = sonuc;

    const tdSil = document.createElement('td');
    const silBtn = document.createElement('button');
    silBtn.type = 'button';
    silBtn.className = 'sil';
    silBtn.textContent = 'Sil';
    silBtn.addEventListener('click', () => tr.remove());
    tdSil.appendChild(silBtn);

    tr.append(tdNo, tdIsim, tdNot, tdSonuc, tdSil);
    tbody.appendChild(tr);

    numaraInput.value = '';
    isimInput.value = '';
    notInput.value = '';
}
