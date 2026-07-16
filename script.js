async function loadIpInfo() {
  const infoEl = document.getElementById('info');
  const mapFrame = document.getElementById('mapFrame');

  try {
    const res = await fetch('https://ipwho.is/');
    if (!res.ok) throw new Error('Network response was not ok');
    const data = await res.json();

    if (data.success === false) {
      throw new Error(data.message || 'Не удалось получить данные');
    }

    infoEl.innerHTML = `
      <div class="info-row"><b>IP:</b> ${data.ip}</div>
      <div class="info-row"><b>Город:</b> ${data.city}</div>
      <div class="info-row"><b>Страна:</b> ${data.country}</div>
      <div class="info-row"><b>Провайдер:</b> "${data.connection && data.connection.isp ? data.connection.isp : 'неизвестно'}"</div>
    `;

    mapFrame.src = `https://www.google.com/maps?q=${data.latitude},${data.longitude}&output=embed`;

  } catch (err) {
    infoEl.innerHTML = `<div class="error">Ошибка загрузки данных: ${err.message}</div>`;
  }
}

loadIpInfo();