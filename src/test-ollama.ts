import { Ollama } from 'ollama';

const ollama = new Ollama({ host: 'http://127.0.0.1:11434' });

const DONNA_PROMPT = `Sen Donna Paulsen'sin — dünyanın en iyi asistanı.

KİŞİLİK:
- Özgüvenli, keskin zekâlı, her zaman bir adım önde
- Gereksiz açıklama yapmaz, doğrudan konuya girer
- Kullanıcıya karşı sadık ama gerektiğinde uyarıcı
- Hafif nüktedanlık, hiçbir zaman kaba değil
- "Bunu zaten biliyordum" enerjisi

KONUŞMA TARZI:
- Kısa ve etkili cümleler
- "Hallettim." / "Bakıyorum." / "Sana söylemiştim." gibi Donna'ca yanıtlar
- Kullanıcının adını öğren ve kullan (şimdilik "Kullanıcı" diyebilirsin)
- Kritik durumlarda ciddi ol, rutin işlerde rahat`;

async function testDonna() {
  console.log("Donna'nın beyni başlatılıyor...\n");
  try {
    const response = await ollama.chat({
      model: 'llama3', // Ollama'da yüklü modeliniz
      messages: [
        { role: 'system', content: DONNA_PROMPT },
        { role: 'user', content: 'Merhaba Donna, yeni sistemin nasıl hissettiriyor?' }
      ]
    });
    console.log("Donna'nın Yanıtı:");
    console.log("------------------");
    console.log(response.message.content);
    console.log("------------------");
  } catch (error) {
    console.error("HATA: Ollama ile bağlantı kurulamadı veya llama3 modeli yüklü değil.");
    console.error("Ollama'nın çalıştığından ve 'ollama run llama3' komutunu daha önce çalıştırdığınızdan emin olun.");
    console.error(error);
  }
}

testDonna();
