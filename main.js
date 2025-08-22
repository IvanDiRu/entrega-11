// --- Tabla de bancos ---
const bancos = {
  "2080": "Abanca Corporación Bancaria",
  "0061": "Banca March",
  "0188": "Banco Alcalá",
  "0182": "Banco Bilbao Vizcaya Argentaria",
  "0130": "Banco Caixa Geral",
  "0234": "Banco Caminos",
  "2105": "Banco Castilla-La Mancha",
  "0240": "Banco de Crédito Social Cooperativo",
  "0081": "Banco de Sabadell",
  "0487": "Banco Mare Nostrum",
  "0186": "Banco Mediolanum",
  "0238": "Banco Pastor",
  "0075": "Banco Popular Español",
  "0049": "Banco Santander",
  "3873": "Banco Santander Totta",
  "2038": "Bankia",
  "0128": "Bankinter",
  "0138": "Bankoa",
  "0152": "Barclays Bank PLC",
  "3842": "BNP Paribas Paris",
  "3025": "Caixa de Credit del Enginyers",
  "2100": "Caixabank",
  "2045": "Caja de Ahorros y Monte de Piedad de Ontinyent",
  "3035": "Caja Laboral Popular CC",
  "3081": "Caja Rural Castilla-La Mancha",
  "3058": "Cajamar Caja Rural",
  "2000": "Cecabank",
  "1474": "Citibank Europe PLC",
  "3821": "Commerzbank AG",
  "3877": "Danske Bank A/S",
  "0019": "Deutsche Bank SAE",
  "0239": "EVO Banco",
  "2085": "Ibercaja Banco",
  "1465": "ING Bank NV",
  "2095": "Kutxabank",
  "2048": "Liberbank",
  "0131": "Novo Banco",
  "0073": "Open Bank",
  "0108": "Société Générale",
  "2103": "Unicaja Banco"
};

// --- Función de validación oficial de IBAN ---
function validarIBAN(iban) {
  const ibanClean = iban.replace(/\s|-/g, '').toUpperCase();
  if (!/^ES\d{22}$/.test(ibanClean)) return false;

  // Mover los 4 primeros caracteres al final
  const rearranged = ibanClean.slice(4) + ibanClean.slice(0, 4);

  // Convertir letras a números (A=10, B=11 ... Z=35)
  let numericIban = '';
  for (let char of rearranged) {
    if (char >= 'A' && char <= 'Z') {
      numericIban += (char.charCodeAt(0) - 55).toString();
    } else {
      numericIban += char;
    }
  }

  // Calcular módulo 97
  let remainder = BigInt(numericIban) % 97n;
  return remainder === 1n;
}

// --- IBAN ---
const ibanInput = document.getElementById('iban-input');
const ibanBtn = document.getElementById('iban-btn');
const ibanResult = document.getElementById('iban-result');

ibanBtn.addEventListener('click', () => {
  const ibanRaw = ibanInput.value.trim();
  const ibanClean = ibanRaw.replace(/\s|-/g, '').toUpperCase();

  if (!/^ES\d{22}$/.test(ibanClean)) {
    ibanResult.innerHTML = `<p style="color:red">Formato de IBAN incorrecto.</p>`;
    return;
  }

  if (!validarIBAN(ibanRaw)) {
    ibanResult.innerHTML = `<p style="color:red">IBAN no válido.</p>`;
    return;
  }

  const bankCode = ibanClean.substring(4, 8);
  const branchCode = ibanClean.substring(8, 12);
  const controlDigit = ibanClean.substring(12, 14);
  const accountNumber = ibanClean.substring(14, 24);
  const bankName = bancos[bankCode] || "Desconocido";

  ibanResult.innerHTML = `
    <p><strong>Banco:</strong> ${bankName}</p>
    <p><strong>Código de banco:</strong> ${bankCode}</p>
    <p><strong>Oficina:</strong> ${branchCode}</p>
    <p><strong>Dígito de control:</strong> ${controlDigit}</p>
    <p><strong>Número de cuenta:</strong> ${accountNumber}</p>
  `;
});

// --- Extracción de imágenes ---
const htmlInput = document.getElementById('html-input');
const extractBtn = document.getElementById('extract-btn');
const imagesContainer = document.getElementById('images-container');

extractBtn.addEventListener('click', () => {
  imagesContainer.innerHTML = '';
  const html = htmlInput.value;
  const regex = /<img[^>]*\ssrc=["']([^"']+)["'][^>]*>/g;

  let match;
  const urls = [];

  while ((match = regex.exec(html)) !== null) {
    urls.push(match[1]);
  }

  if (urls.length === 0) {
    imagesContainer.innerHTML = `<p>No se encontraron imágenes.</p>`;
    return;
  }

  urls.forEach(url => {
    const img = document.createElement('img');
    img.src = url;
    imagesContainer.appendChild(img);
  });
});
