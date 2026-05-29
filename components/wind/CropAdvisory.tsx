import React from "react";
import paddy from  "@/assets/coconut.png"
import paddy2 from  "@/assets/Blackgram1.png"
import paddy3 from  "@/assets/corn.png"
import Image from "next/image";

const CropCard = ({ icon: Icon, title, description }) => {
  return (
    <div className="flex items-start gap-4 p-4 bg-white rounded-xl shadow-sm hover:shadow-md transition">
      <div>
        <Image src={Icon} alt="icon" width={80} className="rounded-lg"/>
      </div>
      <div>
        <h3 className="text-green-700 font-semibold mb-1">{title}</h3>
        <p className="text-gray-600 text-xs leading-relaxed">{description}</p>
      </div>
    </div>
  );
};

const CropAdvisory = () => {
  return (
    <div className="max-w-md mx-auto bg-gray-50 p-4 rounded-2xl">
      <div className="flex items-center justify-between mb-4">
        <h2 className="font-semibold text-gray-800">Crop Advisory</h2>
        <button className="text-green-600 text-sm font-medium hover:underline">
          View all
        </button>
      </div>

      <div className="space-y-3">
        <CropCard
          icon={paddy}
          title="பாசனம்"
          description="மண்ணின் ஈரப்பதத்தை பாதுகாக்க தேவைப்பட்டால்."
        />
        <CropCard
          icon={paddy2}
          title="பாசனம்"
          description="மண்ணின் ஈரப்பதத்தை பாதுகாக்க தேவைப்பட்டால்"
        />
        <CropCard
          icon={paddy3}
          title="பாசனம்"
          description="மண்ணின் ஈரப்பதத்தை பாதுகாக்க தேவைப்பட்டால்."
        />
      </div>
    </div>
  );
};

export default CropAdvisory;