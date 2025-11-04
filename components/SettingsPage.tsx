import React from 'react';
import { SetupInstructions } from './SetupInstructions';

export const SettingsPage: React.FC = () => {
  return (
    <div className="flex-grow">
      <h2 className="text-xl font-bold text-white mb-6">Ayarlar ve Kurulum</h2>
      <div className="space-y-6">
        <SetupInstructions />
        <div className="bg-gray-800/50 p-6 rounded-lg border border-gray-700">
            <h3 className="text-lg font-semibold text-white mb-4">Gelecek Özellikler</h3>
            <p className="text-gray-400">Bu alana yakında yeni ajan yapılandırma ayarları (örneğin, taranacak site listesi, tarama sıklığı vb.) eklenecektir.</p>
        </div>
      </div>
    </div>
  );
};