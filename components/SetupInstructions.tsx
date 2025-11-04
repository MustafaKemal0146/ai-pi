import React from 'react';

const CodeBlock: React.FC<{ children: React.ReactNode }> = ({ children }) => (
    <pre className="bg-gray-900/70 p-4 rounded-md mt-2">
        <code className="text-sm text-cyan-300 font-mono">
            {children}
        </code>
    </pre>
);

export const SetupInstructions = () => {
  return (
    <div className="bg-gray-800/50 p-6 rounded-lg border border-gray-700 text-gray-300 space-y-6">
      <div>
        <h3 className="text-lg font-semibold text-white mb-3">1. Proje Kurulumu (İlk Adım)</h3>
        <p>
          Projenin çalışması için gerekli olan tüm yapılandırmaları ve kurulumları otomatikleştiren bir betik hazırladım. Terminali açın ve proje ana dizininde aşağıdaki komutu çalıştırın:
        </p>
        <CodeBlock>./setup.sh</CodeBlock>
        <p className="mt-2">
          Bu betik sizden Gemini API anahtarınızı isteyecek, gerekli Python kütüphanelerini kuracak ve `.env` dosyanızı otomatik olarak oluşturacaktır.
        </p>
      </div>

      <div>
        <h3 className="text-lg font-semibold text-white mb-3">2. Veri Depolama</h3>
        <p>
          "Veriler nereye kaydediliyor?" sorusunun cevabı burada. Arka planda çalışan Python ajanı, topladığı tüm verileri projenin ana dizinindeki <strong className="text-cyan-400">`data/collected_data.sqlite`</strong> adlı bir SQLite veritabanı dosyasına kaydeder.
        </p>
        <p className="mt-2">
          Bu dosya, verilerinizin kalıcı olarak saklandığı yerdir. Bu web paneli, veritabanındaki verileri görselleştirmek için bir arayüzdür.
        </p>
      </div>
      
      <div>
        <h3 className="text-lg font-semibold text-white mb-3">3. Ajanı Arka Planda Sürekli Çalıştırma (systemd)</h3>
        <p>
          Raspberry Pi'nizde terminali kapatsanız bile ajanın 7/24 çalışmaya devam etmesi için en güvenilir yöntem bir `systemd` servisi oluşturmaktır.
        </p>
        <p className="mt-2">
          Önce <code className="text-cyan-400">/etc/systemd/system/ai_agent.service</code> yolunda bir servis dosyası oluşturun (sudo yetkisi gerekebilir):
        </p>
        <CodeBlock>{`[Unit]
Description=AI Pi Data Collector Agent
After=network.target

[Service]
User=pi
WorkingDirectory=/home/pi/ai_pi_agent
ExecStart=/usr/bin/python3 /home/pi/ai_pi_agent/main.py
Restart=always

[Install]
WantedBy=multi-user.target`}
        </CodeBlock>
         <p className="mt-2 text-sm text-yellow-300">
          <strong>Not:</strong> `User` ve `WorkingDirectory` yollarını kendi Raspberry Pi kullanıcı adınıza ve projenizin bulunduğu klasöre göre güncellemeyi unutmayın.
        </p>
      </div>

      <div>
        <h3 className="text-lg font-semibold text-white mb-3">4. Servisi Aktifleştirme</h3>
        <p>
          Dosyayı kaydettikten sonra aşağıdaki komutlarla servisi etkinleştirin ve başlatın:
        </p>
        <CodeBlock>{`sudo systemctl daemon-reload
sudo systemctl enable ai_agent.service
sudo systemctl start ai_agent.service`}
        </CodeBlock>
        <p className="mt-2">
          Servisin durumunu kontrol etmek için: <code className="text-cyan-400">sudo systemctl status ai_agent.service</code>
        </p>
      </div>
    </div>
  );
};