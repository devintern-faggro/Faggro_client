import React from "react";
import { Sprout, Leaf, Bug } from "lucide-react";

const AdvisoryCard = ({ icon: Icon, title, description }) => {
  return (
    <div className="flex items-start gap-4 p-4 bg-white rounded-xl shadow-sm hover:shadow-md transition">
      <div className="bg-green-100 p-3 rounded-lg">
        <Icon className="text-green-600" size={24} />
      </div>
      <div>
        <h3 className="text-green-700 font-semibold text-sm mb-1">{title}</h3>
        <p className="text-gray-600 text-xs leading-relaxed">{description}</p>
      </div>
    </div>
  );
};

const AgriculturalAdvisory = () => {
  return (
    <div className="max-w-md mx-auto bg-gray-50 p-4 rounded-2xl">
      <div className="flex items-center justify-between mb-4">
        <h2 className="font-semibold text-gray-800">Agricultural Advisory</h2>
        <button className="text-green-600 text-sm font-medium hover:underline">
          View all
        </button>
      </div>

      <div className="space-y-3">
        <AdvisoryCard
          icon={Sprout}
          title="பாசனம்"
          description="மண்ணின் ஈரப்பதத்தை பாதுகாக்க தேவைப்பட்டால் நீர்ப்பாசனம் செய்யவும். மழையில் அதிகமான நீர் தேங்காதபடி வடிகால் அமைக்கவும்."
        />

        <AdvisoryCard
          icon={Leaf}
          title="உரமிடல்"
          description="பயிர்களின் வளர்ச்சிக்காக தேவையான உரங்களை சரியான அளவில் பயன்படுத்தவும். இயற்கை உரங்களுக்கு முன்னுரிமை கொடுக்கவும்."
        />

        <AdvisoryCard
          icon={Bug}
          title="காணும் பராமரிப்பு"
          description="பயிர்களில் நோய் மற்றும் பூச்சிகள் தாக்கம் இருப்பதை தொடர்ந்து கண்காணிக்கவும். தேவையான பாதுகாப்பு நடவடிக்கைகளை மேற்கொள்ளவும்."
        />
      </div>
    </div>
  );
};

export default AgriculturalAdvisory;